import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as HTMLElement)?.closest("a,button,[data-cursor]");
      setHovering(Boolean(t));
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    document.documentElement.style.cursor = "none";
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
      document.documentElement.style.cursor = "";
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[150] hidden md:block">
      <div
        ref={dot}
        className="absolute -ml-[3px] -mt-[3px] size-1.5 rounded-full bg-accent"
        style={{ boxShadow: "var(--shadow-glow-accent)" }}
      />
      <div
        ref={ring}
        className="absolute rounded-full border border-primary/70 transition-[width,height,margin,opacity] duration-200"
        style={{
          width: hovering ? 56 : 28,
          height: hovering ? 56 : 28,
          marginLeft: hovering ? -28 : -14,
          marginTop: hovering ? -28 : -14,
          background: hovering ? "oklch(0.55 0.24 293 / 12%)" : "transparent",
          boxShadow: "var(--shadow-glow)",
        }}
      />
    </div>
  );
}
