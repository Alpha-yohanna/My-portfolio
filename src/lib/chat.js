// The server reads at most this many, so older messages are left out.
const MAX_MESSAGES = 10;

const OPEN_CHAT = "open-chat";

// Opens the chat assistant from anywhere on the site.
export function openChat() {
  window.dispatchEvent(new Event(OPEN_CHAT));
}

export function onOpenChat(listener) {
  window.addEventListener(OPEN_CHAT, listener);
  return () => window.removeEventListener(OPEN_CHAT, listener);
}

// Sends the conversation to api/chat.js and passes each piece of the answer to
// `onText` as it arrives. Rejects if there was no complete answer, with the reason
// as the error's `cause`: "quota", "region" or anything else for a fault.
export async function askAssistant(messages, { onText, signal }) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: messages.slice(-MAX_MESSAGES) }),
    signal,
  });
  if (!response.ok || !response.headers.get("content-type")?.includes("ndjson")) {
    const { error } = await response.json().catch(() => ({}));
    throw new Error(`Chat request failed (${response.status})`, { cause: error });
  }

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) throw new Error("The answer was cut off");
    buffer += value;
    const lines = buffer.split("\n");
    buffer = lines.pop();
    for (const line of lines) {
      const part = JSON.parse(line);
      if (part.type === "text") onText(part.text);
      if (part.type === "done") return;
      if (part.type === "error") throw new Error("The assistant could not answer");
    }
  }
}
