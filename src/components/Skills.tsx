import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { skills, skillLinks } from "@/data/portfolio";
import { SectionHeading } from "./ui-kit";

const GROUPS = ["frontend", "backend", "infra", "ai"] as const;
const W = 900;
const H = 520;

export default function Skills() {
  const [active, setActive] = useState<string | null>(null);

  const positions = useMemo(() => {
    const map: Record<string, { x: number; y: number }> = {};
    GROUPS.forEach((g, gi) => {
      const members = skills.filter((s) => s.group === g);
      const cx = W * (0.2 + 0.2 * gi);
      const cy = gi % 2 === 0 ? H * 0.34 : H * 0.66;
      members.forEach((m, i) => {
        const angle = (i / members.length) * Math.PI * 2 + gi;
        const r = 92 + (i % 2) * 34;
        map[m.id] = {
          x: Math.min(W - 70, Math.max(70, cx + Math.cos(angle) * r)),
          y: Math.min(H - 50, Math.max(50, cy + Math.sin(angle) * r * 0.62)),
        };
      });
    });
    return map;
  }, []);

  const neighbours = useMemo(() => {
    if (!active) return new Set<string>();
    const s = new Set<string>([active]);
    skillLinks.forEach(([a, b]) => {
      if (a === active) s.add(b);
      if (b === active) s.add(a);
    });
    return s;
  }, [active]);

  return (
    <section id="skills" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          title="Neural Map"
          subtitle="No progress bars. Hover a node to light the pathways it connects to."
        />
        <div className="glass-panel overflow-hidden p-2 sm:p-6">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full"
            role="img"
            aria-label="Interactive network diagram of technical skills"
          >
            <defs>
              <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
              <filter id="nodeGlow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="6" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {skillLinks.map(([a, b], i) => {
              const pa = positions[a];
              const pb = positions[b];
              if (!pa || !pb) return null;
              const lit = active ? neighbours.has(a) && neighbours.has(b) : false;
              return (
                <motion.line
                  key={i}
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                  stroke="url(#edge)"
                  strokeWidth={lit ? 2 : 1}
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: lit ? 0.95 : 0.22 }}
                  viewport={{ once: true }}
                  animate={{ opacity: lit ? 0.95 : active ? 0.08 : 0.22 }}
                  transition={{ duration: 0.9, delay: i * 0.02 }}
                />
              );
            })}

            {skills.map((s, i) => {
              const p = positions[s.id];
              const lit = !active || neighbours.has(s.id);
              return (
                <motion.g
                  key={s.id}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.03 }}
                  onMouseEnter={() => setActive(s.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(s.id)}
                  onBlur={() => setActive(null)}
                  tabIndex={0}
                  role="listitem"
                  aria-label={s.label}
                  style={{ cursor: "pointer", opacity: lit ? 1 : 0.28 }}
                >
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={active === s.id ? 12 : 7}
                    fill={s.group === "ai" ? "#22D3EE" : s.group === "infra" ? "#A855F7" : "#7C3AED"}
                    filter="url(#nodeGlow)"
                  />
                  <text
                    x={p.x}
                    y={p.y - 18}
                    textAnchor="middle"
                    className="fill-current font-mono"
                    style={{ fontSize: 12, fill: active === s.id ? "#FFFFFF" : "#A1A1AA" }}
                  >
                    {s.label}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {skills.map((s) => (
            <li
              key={s.id}
              onMouseEnter={() => setActive(s.id)}
              onMouseLeave={() => setActive(null)}
              className="rounded-full border border-glass-border bg-glass px-3 py-1 font-mono text-[11px] text-muted-foreground"
            >
              {s.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
