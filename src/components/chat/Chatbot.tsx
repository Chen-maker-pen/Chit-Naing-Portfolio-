import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bot, Send, X } from "lucide-react";
import { profile } from "../../data/profile";
import { siteAudio } from "../../lib/siteAudio";
import { cn } from "../../lib/utils";
import Answer from "./Answer";

interface Message {
  role: "user" | "model";
  content: string;
  /** Shown here only: it is not part of the conversation the assistant sees. */
  failed?: boolean;
}

const GREETING = "Hi! I'm Chit's AI assistant. Ask me about Chit, the projects or the services.";
const SUGGESTIONS = [
  "Who is Chit Naing?",
  "What services does Chit offer?",
  "Which projects use AI?",
  "Is Chit open to an internship?",
];
/** The server accepts this many characters and messages. */
const MAX_QUESTION = 500;
const MAX_MESSAGES = 13;

const FAILED = `I can't answer right now. Please try again in a minute, or email ${profile.email}.`;
const TOO_MANY = `That's a lot of questions! Please wait a few minutes, or email ${profile.email}.`;

/** The conversation without failed turns, cut to a length the server accepts and starting with a question. */
function conversation(messages: Message[]) {
  const kept = messages.filter((message, i) => !message.failed && !messages[i + 1]?.failed);
  const start = Math.max(0, kept.length - MAX_MESSAGES);
  return kept.slice(start + (start % 2)).map(({ role, content }) => ({ role, content }));
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking, open]);

  const toggle = (next: boolean) => {
    siteAudio.flip(next ? 1 : -1);
    setOpen(next);
    if (!next) launcher.current?.focus();
  };

  // Where the chat covers the page (see "compact" in index.css), following a link has to uncover it.
  const handleNavigate = () => {
    if (window.matchMedia("(max-width: 639px), (max-height: 559px)").matches) setOpen(false);
  };

  /** Ready to type, except on a touch screen, where the keyboard would cover the answers. */
  const focusChat = () => {
    const target = window.matchMedia("(pointer: coarse)").matches ? log.current : input.current;
    target?.focus({ preventScroll: true });
  };

  const ask = async (text: string) => {
    const question = text.trim();
    if (!question || thinking) return;
    const next: Message[] = [...messages, { role: "user", content: question }];
    setMessages(next);
    setDraft("");
    setThinking(true);
    siteAudio.tap();
    let reply: Message;
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation(next) }),
      });
      if (!response.ok) reply = { role: "model", content: response.status === 429 ? TOO_MANY : FAILED, failed: true };
      else reply = { role: "model", content: (await response.json()).response };
    } catch {
      reply = { role: "model", content: FAILED, failed: true };
    }
    setMessages([...next, reply]);
    setThinking(false);
    siteAudio.note(reply.failed ? 0 : 4, 0.4);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void ask(draft);
    focusChat();
  };

  return (
    <div
      className="fixed z-40 right-4 bottom-4 md:right-6 md:bottom-6"
      onKeyDown={(event) => {
        // The arrow keys turn the pages of the project viewer behind the chat.
        event.stopPropagation();
        if (event.key === "Escape" && open) toggle(false);
      }}
    >
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Chat with Chit's AI assistant"
            initial={{ opacity: 0, rotateX: 35, rotateY: -25, scale: 0.6 }}
            animate={{ opacity: 1, rotateX: 0, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateX: 25, rotateY: -20, scale: 0.6 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={() => open && focusChat()}
            style={{ transformPerspective: 1100, transformOrigin: "100% 100%" }}
            className="fixed right-6 bottom-24 w-[25rem] h-[min(36rem,100svh-12rem)] compact:inset-x-3 compact:top-18 compact:bottom-3 compact:w-auto compact:max-w-xl compact:ml-auto compact:h-auto flex flex-col rounded-3xl bg-[#0b0914] border border-white/15 shadow-2xl shadow-violet-950/60 overflow-hidden"
          >
            <header className="flex items-center gap-3 pl-5 pr-2 py-2 border-b border-white/10">
              <Bot className="size-6 text-violet-300 shrink-0" />
              <h2 className="mr-auto font-display font-extrabold text-lg text-white">Ask about Chit</h2>
              <button
                type="button"
                onClick={() => toggle(false)}
                aria-label="Close chat"
                className="size-11 grid place-items-center rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </header>

            <div ref={log} role="log" aria-live="polite" tabIndex={-1} className="outline-none flex-1 overflow-y-auto overscroll-contain px-4 py-5 flex flex-col gap-3">
              <Bubble role="model">{GREETING}</Bubble>
              {messages.map((message, i) => (
                <Bubble key={i} role={message.role}>
                  {message.role === "model" ? <Answer text={message.content} onNavigate={handleNavigate} /> : message.content}
                </Bubble>
              ))}
              {thinking && (
                <Bubble role="model">
                  <span className="flex gap-1.5 py-1.5" role="status" aria-label="Thinking">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        className="size-2 rounded-full bg-violet-300"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.7, delay: dot * 0.12, repeat: Infinity }}
                      />
                    ))}
                  </span>
                </Bubble>
              )}
              {messages.length === 0 && (
                <ul className="mt-1 flex flex-col items-start gap-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <li key={suggestion}>
                      <button
                        type="button"
                        onClick={() => {
                          void ask(suggestion);
                          focusChat();
                        }}
                        className="min-h-11 px-4 rounded-full border border-violet-400/40 text-left text-sm font-semibold text-violet-200 hover:bg-violet-500/15 hover:text-white transition-colors cursor-pointer"
                      >
                        {suggestion}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <form onSubmit={handleSubmit} className="p-3 border-t border-white/10">
              <div className="flex gap-2">
                {/* 16px text, or an iPhone zooms the page in. */}
                <input
                  ref={input}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  maxLength={MAX_QUESTION}
                  aria-label="Your question"
                  placeholder="Ask a question"
                  autoComplete="off"
                  enterKeyHint="send"
                  className="min-w-0 flex-1 h-12 px-4 rounded-xl bg-white/5 border border-white/15 text-base text-white placeholder:text-white/50 focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  disabled={thinking || !draft.trim()}
                  aria-label="Send"
                  className="size-12 shrink-0 grid place-items-center rounded-xl bg-primary-deep text-white transition hover:brightness-115 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                >
                  <Send className="size-5" />
                </button>
              </div>
              <p className="mt-2 px-1 text-xs text-white/55">Answered by Google Gemini, so it can be wrong. Please don't share private details.</p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        ref={launcher}
        type="button"
        onClick={() => toggle(!open)}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Ask Chit's AI assistant"}
        initial={{ opacity: 0, scale: 0, rotateY: -180 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.5 }}
        whileHover={{ scale: 1.08, rotateY: 20, transition: { duration: 0.15 } }}
        whileTap={{ scale: 0.92 }}
        style={{ transformPerspective: 500 }}
        className={cn(
          "size-14 md:size-16 grid place-items-center rounded-full bg-gradient-to-b from-violet-400 to-primary-deep text-white border border-white/30 shadow-lg shadow-violet-700/40 cursor-pointer",
          open && "compact:hidden",
        )}
      >
        {open ? <X className="size-7" /> : <Bot className="size-7 md:size-8" />}
      </motion.button>
    </div>
  );
}

function Bubble({ role, children }: { role: Message["role"]; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={cn(
        "max-w-[88%] px-4 py-2.5 rounded-2xl leading-relaxed text-[0.9375rem] flex flex-col gap-1.5 [overflow-wrap:anywhere]",
        role === "user" ? "self-end rounded-br-md bg-primary-deep text-white" : "self-start rounded-bl-md bg-white/[0.07] text-white/85",
      )}
    >
      {children}
    </motion.div>
  );
}
