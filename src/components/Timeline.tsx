import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { timeline } from "@/data/portfolio";
import { SectionHeading } from "./ui-kit";

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="timeline" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          index="05"
          title="Trajectory"
          subtitle="A scroll-driven path through education, research and shipped work."
        />
        <div ref={ref} className="relative pl-10">
          <div className="absolute bottom-0 left-3 top-0 w-px bg-border" />
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute bottom-0 left-3 top-0 w-px"
          >
            <div className="h-full w-full" style={{ background: "var(--gradient-primary)" }} />
          </motion.div>

          <div className="space-y-10">
            {timeline.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="relative"
              >
                <span className="absolute -left-[1.83rem] top-2 size-3 rounded-full border-2 border-background bg-accent shadow-[0_0_16px_2px_oklch(0.8_0.13_205/50%)]" />
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm text-accent">{t.year}</span>
                  <span className="rounded-full border border-glass-border px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-muted-foreground">
                    {t.kind.toUpperCase()}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
