import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { contactInfo } from "../../data/siteData";
import { useHideOnScroll } from "../../hooks/useHideOnScroll";
import { askAssistant, onOpenChat } from "../../lib/chat";
import { getLenis } from "../../lib/lenisSingleton";
import Arrow from "../ui/Arrow";
import ChatText from "./ChatText";

const MAX_QUESTION = 1000;
const external = { target: "_blank", rel: "noopener noreferrer" };

const suggestions = [
  "What do you need from me to start a project?",
  "How much does a mobile app cost?",
  "Do I need a website or a landing page?",
  "Tell me about TeamHub",
];

const failures = {
  quota: "I\u2019ve reached my free question limit for now.",
  region: "The AI assistant isn\u2019t available in your region.",
  other: "I can\u2019t answer that right now.",
};

const smallScreen = () => window.matchMedia("(max-width: 639px)").matches;

// A dialog in the corner on larger screens, and the full screen on phones.
function Chat() {
  const dialogRef = useRef(null);
  const launcherRef = useRef(null);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const requestRef = useRef(null);
  const [open, setOpen] = useState(false);
  const scrollingDown = useHideOnScroll();
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("idle"); // idle, waiting or failed

  const [failure, setFailure] = useState("other");

  const waiting = status === "waiting";

  const show = () => {
    const dialog = dialogRef.current;
    if (dialog.open) return;
    if (smallScreen()) {
      dialog.showModal();
      getLenis()?.stop();
    } else {
      dialog.show();
      inputRef.current.focus();
    }
    setOpen(true);
  };

  const close = () => dialogRef.current.close();

  const handleClose = () => {
    getLenis()?.start();
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus({ preventScroll: true }));
  };

  useEffect(() => onOpenChat(show), []);
  useEffect(() => () => requestRef.current?.abort(), []);

  // Keep the newest words in view, unless the visitor has scrolled up to read.
  const following = useRef(true);
  useEffect(() => {
    const log = logRef.current;
    if (following.current) log.scrollTop = log.scrollHeight;
  }, [messages, status, open]);

  const ask = async (history) => {
    const request = new AbortController();
    requestRef.current = request;
    following.current = true;
    setMessages(history);
    setStatus("waiting");

    let answer = "";
    try {
      await askAssistant(history, {
        signal: request.signal,
        onText: (text) => {
          answer += text;
          setMessages([...history, { role: "assistant", content: answer }]);
        },
      });
      setStatus("idle");
    } catch (error) {
      setFailure(error.cause in failures ? error.cause : "other");
      // Stopping an answer part-way keeps what had already arrived.
      setStatus(request.signal.aborted ? "idle" : "failed");
    }
  };

  const send = (question) => {
    const content = question.trim();
    if (!content || waiting) return;
    setDraft("");
    ask([...messages, { role: "user", content }]);
  };

  const retry = () => ask(messages.slice(0, messages.findLastIndex(({ role }) => role === "user") + 1));

  const handleSubmit = (event) => {
    event.preventDefault();
    send(draft);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) handleSubmit(event);
  };

  // On phones the chat covers the page, so step aside when a link is followed.
  const handleNavigate = () => {
    if (smallScreen()) close();
  };

  const thinking = waiting && messages.at(-1)?.role === "user";

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-label="Ask me anything (AI assistant)"
        className={clsx(
          "chat-launcher group fixed z-40 flex h-14 items-center justify-center gap-3 border-2 border-yellow bg-black font-semibold text-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.6)] transition-[transform,opacity,color,visibility] duration-500 ease-premium hover:text-yellow max-sm:w-14 sm:px-5",
          (open || scrollingDown) && "invisible translate-y-4 opacity-0",
        )}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-6 w-6 shrink-0 text-yellow">
          <path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5" />
        </svg>
        <span className="max-sm:hidden">Ask me anything</span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={handleClose}
        onKeyDown={(event) => event.key === "Escape" && close()}
        aria-labelledby="chat-title"
        className="chat-panel fixed z-[60] m-0 max-h-none max-w-none flex-col overflow-hidden bg-cream text-black"
      >
        <header className="flex shrink-0 items-center justify-between gap-4 bg-black px-5 py-4 text-cream">
          <div>
            <h2 id="chat-title" className="text-lg font-extrabold leading-tight tracking-[-0.02em] text-yellow">Ask about my work</h2>
            <p className="mt-0.5 text-sm">Alpha&rsquo;s AI assistant</p>
          </div>
          <button type="button" onClick={close} aria-label="Close chat" className="-mr-2 grid h-11 w-11 shrink-0 place-items-center transition-colors hover:text-yellow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className="h-6 w-6">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </header>

        <div
          ref={logRef}
          data-lenis-prevent
          onScroll={({ currentTarget: log }) => {
            following.current = log.scrollHeight - log.scrollTop - log.clientHeight < 48;
          }}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 leading-relaxed"
        >
          <p>
            Hello! Ask me about Alpha&rsquo;s services, prices, projects or how
            to start working together.
          </p>

          {messages.length === 0 && (
            <ul aria-label="Suggested questions" className="mt-5 space-y-2">
              {suggestions.map((question) => (
                <li key={question}>
                  <button
                    type="button"
                    onClick={() => send(question)}
                    className="group flex min-h-12 w-full items-center justify-between gap-3 bg-butter px-4 py-2.5 text-left font-semibold leading-snug transition-colors duration-300 hover:bg-yellow"
                  >
                    {question}
                    <Arrow className="h-4 w-4 transition-transform duration-300 ease-premium group-hover:translate-x-1" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <ol role="log" aria-label="Conversation" aria-busy={waiting} className="space-y-4">
            {messages.map(({ role, content }, index) => (
              <li
                key={index}
                className={clsx(
                  "w-fit max-w-[88%] px-4 py-3 [overflow-wrap:anywhere] first:mt-5",
                  role === "user" ? "ml-auto whitespace-pre-wrap bg-black text-cream" : "bg-sand",
                )}
              >
                <span className="sr-only">{role === "user" ? "You: " : "Assistant: "}</span>
                {role === "user" ? content : <ChatText text={content} onNavigate={handleNavigate} />}
              </li>
            ))}
          </ol>

          {thinking && (
            <p role="status" className="mt-4 flex w-fit items-center gap-1.5 bg-sand px-4 py-4">
              <span className="sr-only">The assistant is thinking</span>
              {[0, 1, 2].map((dot) => (
                <span key={dot} aria-hidden="true" className="chat-dot h-2 w-2 bg-black" style={{ "--i": dot }} />
              ))}
            </p>
          )}

          {status === "failed" && (
            <div role="alert" className="mt-4 border-2 border-black bg-white p-4">
              <p className="font-bold">{failures[failure]}</p>
              <p className="mt-1">Alpha can help you directly on WhatsApp or by email.</p>
              <div className="mt-3 flex flex-wrap gap-2 font-semibold">
                <a href={contactInfo.whatsapp} {...external} className="inline-flex min-h-11 items-center bg-black px-4 text-white transition-colors hover:text-yellow">WhatsApp</a>
                <a href={`mailto:${contactInfo.email}`} className="inline-flex min-h-11 items-center bg-black px-4 text-white transition-colors hover:text-yellow">Email</a>
                {failure !== "region" && (
                  <button type="button" onClick={retry} className="text-link min-h-11 px-2">Try again</button>
                )}
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="shrink-0 border-t border-black/20 bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
          <div className="flex items-end gap-2">
            <label htmlFor="chat-question" className="sr-only">Your question</label>
            <textarea
              ref={inputRef}
              id="chat-question"
              rows={1}
              value={draft}
              maxLength={MAX_QUESTION}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your question"
              data-lenis-prevent
              className="max-h-32 min-h-12 flex-1 resize-none border-2 border-black bg-white px-3 py-2.5 text-base leading-snug outline-offset-2 [field-sizing:content] placeholder:text-muted"
            />
            {waiting ? (
              <button type="button" onClick={() => requestRef.current.abort()} aria-label="Stop answering" className="grid h-12 w-12 shrink-0 place-items-center bg-black text-yellow">
                <span aria-hidden="true" className="h-3.5 w-3.5 bg-current" />
              </button>
            ) : (
              <button type="submit" disabled={!draft.trim()} aria-label="Send question" className="grid h-12 w-12 shrink-0 place-items-center bg-yellow transition-colors duration-300 enabled:hover:bg-black enabled:hover:text-yellow disabled:opacity-50">
                <Arrow className="h-5 w-5" />
              </button>
            )}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Answers come from Google Gemini and can be wrong. Google may review chats, so leave out
            personal details. Confirm prices with Alpha on{" "}
            <a href={contactInfo.whatsapp} {...external} className="font-semibold text-black underline underline-offset-2">WhatsApp</a> or{" "}
            <a href={`mailto:${contactInfo.email}`} className="font-semibold text-black underline underline-offset-2">email</a>.
          </p>
        </form>
      </dialog>
    </>
  );
}

export default Chat;
