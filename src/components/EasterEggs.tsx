import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function EasterEggs() {
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let typed = "";
    let konami: string[] = [];

    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target?.matches("input, textarea")) return;

      typed = (typed + e.key.toLowerCase()).slice(-12);
      if (typed.endsWith("sudo")) {
        setToast("Access Denied. Nice try, operator.");
        typed = "";
      }
      if (typed.endsWith("credits")) {
        setToast("Built by Udhayakumar R · UDHAY OS v2.5 · Chennai, India");
        typed = "";
      }

      konami = [...konami, e.key].slice(-KONAMI.length);
      if (konami.join(",") === KONAMI.join(",")) {
        document.body.classList.toggle("retro-mode");
        setToast("RETRO MODE toggled. Welcome to 1987.");
        konami = [];
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(id);
  }, [toast]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          role="status"
          aria-live="polite"
          className="glass-panel fixed bottom-6 left-1/2 z-[140] -translate-x-1/2 px-5 py-3 font-mono text-xs text-accent"
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
