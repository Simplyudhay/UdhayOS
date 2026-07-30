import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiPlus } from "react-icons/fi";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "./ui-kit";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<string, string> = {
  ACTIVE: "text-success border-success/40",
  PUBLISHED: "text-accent border-accent/40",
  DEPLOYING: "text-secondary border-secondary/40",
};

export default function Projects() {
  const [open, setOpen] = useState<string | null>(projects[0].id);

  return (
    <section id="projects" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          title="Mission Files"
          subtitle="Each project is a sealed file. Open one to read the full briefing."
        />

        <div className="divide-y divide-border border-y border-border">
          {projects.map((p, i) => {
            const isOpen = open === p.id;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.05 }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : p.id)}
                  aria-expanded={isOpen}
                  aria-controls={`file-${p.id}`}
                  className="group flex w-full items-center gap-4 py-6 text-left transition-colors hover:bg-glass sm:gap-8"
                >
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] tracking-[0.25em] text-primary">
                      {p.codename}
                    </span>
                    <span className="mt-1.5 block text-xl font-semibold leading-tight transition-colors group-hover:text-accent sm:text-2xl">
                      {p.title}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "hidden shrink-0 rounded-full border px-3 py-1 font-mono text-[10px] tracking-widest sm:block",
                      STATUS_STYLE[p.status],
                    )}
                  >
                    {p.status}
                  </span>
                  <span className="hidden shrink-0 font-mono text-xs text-muted-foreground md:block">
                    {p.period}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="flex size-9 shrink-0 items-center justify-center rounded-full border border-glass-border text-accent"
                    aria-hidden
                  >
                    <FiPlus />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`file-${p.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-10 lg:grid-cols-[1.1fr_1fr]">
                        <div className="glass-panel relative overflow-hidden p-6">
                          <div
                            className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-24 opacity-25"
                            style={{
                              background:
                                "linear-gradient(to bottom, transparent, oklch(0.8 0.13 205 / 40%), transparent)",
                            }}
                          />
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            {p.summary}
                          </p>
                          <h4 className="mt-6 font-mono text-[10px] tracking-[0.25em] text-accent">
                            KEY FEATURES
                          </h4>
                          <ul className="mt-3 space-y-2 text-sm">
                            {p.features.map((f) => (
                              <li key={f} className="flex gap-2 text-muted-foreground">
                                <span className="text-primary">▸</span>
                                {f}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-6 flex flex-wrap gap-2">
                            {p.stack.map((s) => (
                              <span
                                key={s}
                                className="rounded-full border border-glass-border bg-glass px-3 py-1 font-mono text-[11px] text-muted-foreground"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="glass-panel p-5">
                            <h4 className="font-mono text-[10px] tracking-[0.25em] text-accent">
                              CHALLENGES
                            </h4>
                            <p className="mt-2 text-sm text-muted-foreground">{p.challenges}</p>
                          </div>
                          <div className="glass-panel p-5">
                            <h4 className="font-mono text-[10px] tracking-[0.25em] text-accent">
                              ARCHITECTURE
                            </h4>
                            <p className="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">
                              {p.architecture}
                            </p>
                          </div>
                          {p.links.length > 0 && (
                            <div className="flex flex-wrap gap-3">
                              {p.links.map((l) => (
                                <a
                                  key={l.href}
                                  href={l.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-primary-foreground"
                                  style={{ background: "var(--gradient-primary)" }}
                                >
                                  {l.label} <FiExternalLink aria-hidden />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
