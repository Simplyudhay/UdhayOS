import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";


const LOGS = [
  "Initializing Neural Engine...",
  "Loading Modules...",
  "Connecting AI Core...",
  "Authenticating Visitor...",
  "Loading Projects...",
  "Preparing Experience...",
  "Starting UDHAY OS...",
  "Welcome.",
];

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [gone, setGone] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = reduced ? 90 : 320;
    let i = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const tick = () => {
      setLines(LOGS.slice(0, i + 1));
      setProgress(Math.round(((i + 1) / LOGS.length) * 100));
      i += 1;
      if (i < LOGS.length) timers.push(setTimeout(tick, step + 120));
      else
        timers.push(
          setTimeout(() => {
            setGone(true);
            timers.push(setTimeout(() => doneRef.current(), 700));
          }, 550),
        );
    };
    timers.push(setTimeout(tick, 220));
    return () => timers.forEach(clearTimeout);
  }, []);


  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          exit={{ opacity: 0, filter: "blur(12px)", scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
          role="status"
          aria-live="polite"
        >
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative w-full max-w-md px-6 font-mono text-sm">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 flex items-center gap-3"
            >
              <div className="relative size-3">
                <span className="absolute inset-0 rounded-full bg-accent" />
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-accent" />
              </div>
              <span className="animate-flicker font-display text-2xl font-bold tracking-[0.3em] text-gradient">
                UDHAY&nbsp;OS
              </span>
            </motion.div>

            <div className="min-h-[11rem] space-y-1.5">
              {lines.map((line, idx) => (
                <motion.p
                  key={line + idx}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={
                    idx === LOGS.length - 1
                      ? "text-accent"
                      : "text-muted-foreground"
                  }
                >
                  <span className="text-primary">›</span> {line}
                </motion.p>
              ))}
            </div>

            <div className="mt-8">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "var(--gradient-primary)" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.35 }}
                />
              </div>
              <div className="mt-2 flex justify-between text-[10px] tracking-widest text-muted-foreground">
                <span>BOOT SEQUENCE</span>
                <span>{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
