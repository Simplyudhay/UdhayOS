import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSend, FiX, FiCpu } from "react-icons/fi";
import { assistantKnowledge } from "@/data/portfolio";

type Msg = { role: "user" | "ai"; text: string };

const SUGGESTIONS = ["Show projects", "Skills", "Experience", "Open resume"];

function answerFor(q: string) {
  const s = q.toLowerCase();
  const hit = assistantKnowledge.find((k) => k.keys.some((key) => s.includes(key)));
  return (
    hit?.answer ??
    "No matching record in local memory. Try asking about projects, skills, experience, education, publications or contact."
  );
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "ai", text: "UDHAY OS assistant online. Ask me about projects, skills or experience." },
  ]);
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);
    const reply = answerFor(text);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { role: "ai", text: reply }]);
    }, 700);
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="glow fixed bottom-6 right-6 z-[130] flex size-14 items-center justify-center rounded-full text-primary-foreground"
        style={{ background: "var(--gradient-primary)" }}
      >
        {open ? <FiX size={20} aria-hidden /> : <FiCpu size={20} aria-hidden />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="AI assistant"
            className="glass-panel fixed bottom-24 right-4 z-[130] flex h-[26rem] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden"
          >
            <div className="flex items-center gap-2 border-b border-glass-border px-4 py-3 font-mono text-[10px] tracking-[0.25em] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-success" />
              ASSISTANT · LOCAL MODE
            </div>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
              {msgs.map((m, i) => (
                <div
                  key={i}
                  className={
                    m.role === "user"
                      ? "ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary/25 px-3.5 py-2"
                      : "max-w-[90%] rounded-2xl rounded-bl-sm bg-glass px-3.5 py-2 text-muted-foreground"
                  }
                >
                  {m.text}
                </div>
              ))}
              {typing && (
                <div className="flex gap-1 px-2">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 1, repeat: Infinity, delay: d * 0.18 }}
                      className="size-1.5 rounded-full bg-accent"
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 px-3 pb-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-full border border-glass-border px-2.5 py-1 font-mono text-[10px] text-muted-foreground hover:text-accent"
                >
                  {s}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-glass-border p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask something…"
                aria-label="Message the assistant"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex size-8 shrink-0 items-center justify-center rounded-full text-primary-foreground"
                style={{ background: "var(--gradient-primary)" }}
              >
                <FiSend size={14} aria-hidden />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
