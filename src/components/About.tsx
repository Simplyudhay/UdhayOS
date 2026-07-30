import { motion } from "framer-motion";
import { aboutCards } from "@/data/portfolio";
import { SectionHeading } from "./ui-kit";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          title="System Profile"
          subtitle="No paragraphs. Just the modules that make up how I work."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aboutCards.map((card, i) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, rotateX: 3, rotateY: -3 }}
              style={{ transformPerspective: 900 }}
              className="glass-panel group relative overflow-hidden p-6"
            >
              <div
                className="absolute inset-x-0 top-0 h-px opacity-0 transition-opacity group-hover:opacity-100"
                style={{ background: "var(--gradient-primary)" }}
              />
              <p className="font-mono text-[10px] tracking-[0.28em] text-accent">
                {card.label.toUpperCase()}
              </p>
              <h3 className="mt-3 text-xl font-semibold">{card.title}</h3>
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                {card.lines.map((l) => (
                  <li key={l} className="flex gap-2">
                    <span className="text-primary">▸</span>
                    {l}
                  </li>
                ))}
              </ul>
              <div className="pointer-events-none absolute -bottom-16 -right-16 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: "var(--gradient-primary)" }}
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
