import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiSearch, FiExternalLink } from "react-icons/fi";
import { posts, publications } from "@/data/portfolio";
import { SectionHeading } from "./ui-kit";

export default function Journal() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return posts;
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(s) ||
        p.excerpt.toLowerCase().includes(s) ||
        p.tags.some((t) => t.toLowerCase().includes(s)),
    );
  }, [q]);

  return (
    <section id="journal" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="07"
          title="Journal & Papers"
          subtitle="Notes from research, engineering and published work."
        />

        <div className="glass-panel mb-6 flex items-center gap-3 !rounded-full px-4 py-2.5">
          <FiSearch aria-hidden className="text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search notes and tags"
            aria-label="Search journal entries"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
              whileHover={{ y: -5 }}
              className="glass-panel group p-6"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-muted-foreground">
                <span>{p.date}</span>
                <span className="text-primary">•</span>
                <span>{p.read} read</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold transition-colors group-hover:text-accent">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-glass-border px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
          {filtered.length === 0 && (
            <p className="font-mono text-sm text-muted-foreground">No entries matched "{q}".</p>
          )}
        </div>

        <h3 className="mt-16 font-mono text-[10px] tracking-[0.28em] text-accent">PUBLICATIONS</h3>
        <ul className="mt-4 divide-y divide-border border-y border-border">
          {publications.map((pub) => (
            <li key={pub.title}>
              <a
                href={pub.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-glass"
              >
                <span>
                  <span className="block font-medium transition-colors group-hover:text-accent">
                    {pub.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{pub.venue}</span>
                </span>
                <span className="flex shrink-0 items-center gap-3 font-mono text-xs text-muted-foreground">
                  {pub.year}
                  <FiExternalLink aria-hidden />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
