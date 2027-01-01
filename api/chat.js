// The chat assistant's backend: a Vercel function that holds the API key and
// answers from api/_knowledge.js, using Google Gemini's free tier. It replies with
// one JSON object per line: {"type":"text","text":"..."} as the answer arrives,
// then {"type":"done"} or {"type":"error"}. If it cannot start an answer it sends
// {"error":"quota" | "region" | ...} instead.
import { systemPrompt } from "./_knowledge.js";

// Both are free of charge on the free tier: https://ai.google.dev/gemini-api/docs/pricing
// Google counts each model's allowance separately, so the second one takes over
// when the first has run out or is overloaded.
const MODELS = ["gemini-helium", "gemini-3.5-flash-lite"];
const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models";

const MAX_BODY = 60_000;
const MAX_QUESTION = 1000;
const MAX_MESSAGES = 10;
const MAX_ANSWER_TOKENS = 2048;
const TIMEOUT_MS = 45_000;

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

// Google only allows the free tier to serve people outside the European Economic
// Area, Switzerland and the United Kingdom: https://ai.google.dev/gemini-api/terms
const PAID_ONLY_COUNTRIES = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH GB".split(" "),
);

// Shares the free allowance between visitors. Each server instance counts
// separately, so this is a brake, and Google's own quota is the hard stop.
const LIMITS = [
  { span: MINUTE, max: 6 },
  { span: DAY, max: 40 },
];
const visits = new Map();

function tooMany(ip) {
  const now = Date.now();
  if (visits.size > 5000) visits.clear();
  const times = (visits.get(ip) ?? []).filter((time) => now - time < DAY);
  if (LIMITS.some(({ span, max }) => times.filter((time) => now - time < span).length >= max)) return true;
  visits.set(ip, [...times, now]);
  return false;
}

// Returns the conversation in the shape Gemini expects, or null if it is not valid.
function readMessages(body) {
  if (!Array.isArray(body?.messages)) return null;
  const messages = body.messages.slice(-MAX_MESSAGES).map((message) => ({
    role: message?.role,
    content: typeof message?.content === "string" ? message.content.trim() : "",
  }));
  while (messages[0]?.role === "assistant") messages.shift();

  const valid = messages.every(
    ({ role, content }) =>
      content && (role === "assistant" ? content.length <= 10_000 : role === "user" && content.length <= MAX_QUESTION),
  );
  if (!valid || messages.at(-1)?.role !== "user") return null;
  return messages.map(({ role, content }) => ({
    role: role === "assistant" ? "model" : "user",
    parts: [{ text: content }],
  }));
}

function sameSite(request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

const refuse = (status, error) => Response.json({ error }, { status });

// When each model's quota is expected back, so that it is left alone until then.
const pausedUntil = new Map();

// Daily quotas reset at midnight Pacific time.
function untilPacificMidnight() {
  const [hours, minutes] = new Date()
    .toLocaleTimeString("en-GB", { timeZone: "America/Los_Angeles", hour: "2-digit", minute: "2-digit" })
    .split(":")
    .map(Number);
  return DAY - (hours * 60 + minutes) * MINUTE;
}

function pause(model, details = []) {
  const daily = details.some(({ violations }) => violations?.some(({ quotaId }) => /PerDay/i.test(quotaId ?? "")));
  const seconds = Number.parseFloat(details.find(({ retryDelay }) => retryDelay)?.retryDelay);
  const wait = daily ? untilPacificMidnight() : (seconds || 60) * 1000;
  pausedUntil.set(model, Date.now() + wait);
  console.warn(`Chat: ${model} has used its ${daily ? "daily" : "short-term"} free quota. Pausing it for ${Math.ceil(wait / 1000)}s.`);
}

// Starts an answer with the first model that is able to give one.
async function startAnswer(contents, signal) {
  let failure = "quota";

  for (const model of MODELS) {
    if ((pausedUntil.get(model) ?? 0) > Date.now()) continue;

    let response;
    try {
      response = await fetch(`${ENDPOINT}/${model}:streamGenerateContent?alt=sse`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            maxOutputTokens: MAX_ANSWER_TOKENS,
            thinkingConfig: { thinkingLevel: "LOW" },
          },
        }),
        signal,
      });
    } catch (error) {
      console.error(`Chat: could not reach ${model}: ${error.message}`);
      failure = "unavailable";
      if (signal.aborted) break;
      continue;
    }
    if (response.ok) return { response };

    const { error } = await response.json().catch(() => ({}));
    if (response.status === 429) {
      pause(model, error?.details);
      continue;
    }
    console.error(`Chat: ${model} returned ${response.status}: ${error?.message ?? "no details"}`);
    failure = "unavailable";
    // The key or project is at fault, so another model would fail the same way.
    if (response.status === 401 || response.status === 403) break;
    if (error?.details?.some(({ reason }) => reason === "API_KEY_INVALID")) break;
  }
  return { failure };
}

// Yields each event of Gemini's reply, which arrives as "data: {...}" lines.
async function* readEvents(body) {
  const decoder = new TextDecoder();
  let buffer = "";
  for await (const chunk of body) {
    buffer += decoder.decode(chunk, { stream: true });
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop();
    for (const line of lines) if (line.startsWith("data:")) yield JSON.parse(line.slice(5));
  }
  if (buffer.startsWith("data:")) yield JSON.parse(buffer.slice(5));
}

export async function POST(request) {
  if (!sameSite(request)) return refuse(403, "forbidden");
  if (PAID_ONLY_COUNTRIES.has(request.headers.get("x-vercel-ip-country"))) return refuse(403, "region");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return refuse(429, "quota");

  let contents = null;
  try {
    const raw = await request.text();
    if (raw.length <= MAX_BODY) contents = readMessages(JSON.parse(raw));
  } catch {
    // Not JSON: handled below.
  }
  if (!contents) return refuse(400, "invalid_request");

  if (!process.env.GEMINI_API_KEY) {
    console.error("Chat: GEMINI_API_KEY is not set, so the assistant cannot answer.");
    return refuse(503, "unavailable");
  }

  const stopped = new AbortController();
  const signal = AbortSignal.any([stopped.signal, AbortSignal.timeout(TIMEOUT_MS)]);
  const { response, failure } = await startAnswer(contents, signal);
  if (!response) return refuse(failure === "quota" ? 429 : 503, failure);

  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      const send = (line) => {
        if (!stopped.signal.aborted) controller.enqueue(encoder.encode(`${JSON.stringify(line)}\n`));
      };

      let answered = false;
      let finish;
      try {
        for await (const event of readEvents(response.body)) {
          const candidate = event.candidates?.[0];
          for (const { text, thought } of candidate?.content?.parts ?? []) {
            if (!text || thought) continue;
            answered = true;
            send({ type: "text", text });
          }
          finish = candidate?.finishReason ?? event.promptFeedback?.blockReason ?? finish;
        }
        const complete = answered && (finish === "STOP" || finish === "MAX_TOKENS");
        if (!complete) console.error(`Chat: the answer ended early (${finish ?? "connection closed"}).`);
        send({ type: complete ? "done" : "error" });
      } catch (error) {
        if (!stopped.signal.aborted) {
          console.error(`Chat: the answer was interrupted: ${error.message}`);
          send({ type: "error" });
        }
      }
      if (!stopped.signal.aborted) controller.close();
    },
    // The visitor closed the page or pressed stop.
    cancel() {
      stopped.abort();
    },
  });

  return new Response(body, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
