import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "./ui-kit";

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="03"
          title="Mission Logs"
          subtitle="Deployment history, in reverse chronological order."
        />
        <div className="space-y-5">
          {experience.map((e, i) => (
            <motion.article
              key={e.company}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel relative overflow-hidden p-6 md:p-8"
            >
              <span
                className="absolute inset-y-0 left-0 w-[2px]"
                style={{ background: "var(--gradient-primary)" }}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.25em] text-accent">
                    LOG_{String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold">{e.role}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {e.company} · {e.location}
                  </p>
                </div>
                <span className="rounded-full border border-glass-border px-3 py-1 font-mono text-[11px] text-muted-foreground">
                  {e.duration}
                </span>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                {e.achievements.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span className="text-primary">▸</span>
                    {a}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {e.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-glass px-3 py-1 font-mono text-[11px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
