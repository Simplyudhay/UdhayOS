import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiLinkedin, FiArrowDown, FiDownload } from "react-icons/fi";
import { profile } from "@/data/portfolio";
import { MagneticButton } from "./ui-kit";

function Clock() {
  const [now, setNow] = useState<string>("--:--:--");
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false });
    setNow(fmt());
    const id = setInterval(() => setNow(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="font-mono text-foreground">{now} IST</span>;
}

export function StatusWidget() {
  const rows = [
    { k: "System", v: <span className="text-success">ONLINE</span> },
    { k: "Location", v: <span className="text-foreground">India</span> },
    { k: "Availability", v: <span className="text-accent">{profile.availability}</span> },
    { k: "Local time", v: <Clock /> },
  ];
  return (
    <div className="glass-panel w-full max-w-xs p-4">
      <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-muted-foreground">
        <span className="size-1.5 rounded-full bg-success" />
        LIVE STATUS
      </div>
      <dl className="space-y-2 text-xs">
        {rows.map((r) => (
          <div key={r.k} className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">{r.k}</dt>
            <dd className="truncate">{r.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setWordIndex((i) => (i + 1) % profile.rotatingWords.length),
      2200,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-6 pb-20 pt-32 md:px-10"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="glass-panel mb-8 inline-flex items-center gap-2 !rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.25em] text-muted-foreground"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            UDHAY OS v2.5 — SESSION AUTHENTICATED
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-[19vw] font-bold leading-[0.82] tracking-tighter sm:text-[13rem] lg:text-[11rem]"
          >
            <span className="text-gradient">{profile.handle}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-lg text-muted-foreground sm:text-2xl"
          >
            {profile.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-4">
                {i > 0 && <span className="text-primary">/</span>}
                {r}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-4 flex h-9 items-baseline gap-3 font-mono text-sm"
          >
            <span className="text-muted-foreground">status:</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={profile.rotatingWords[wordIndex]}
                initial={{ y: 14, opacity: 0, filter: "blur(4px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -14, opacity: 0, filter: "blur(4px)" }}
                transition={{ duration: 0.35 }}
                className="text-gradient-violet text-xl font-semibold"
              >
                {profile.rotatingWords[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <MagneticButton href="#projects">
              Explore Work <FiArrowDown aria-hidden />
            </MagneticButton>
            <MagneticButton href={profile.resume} variant="ghost">
              <FiDownload aria-hidden /> Resume
            </MagneticButton>
            <MagneticButton href={profile.github} variant="ghost" ariaLabel="GitHub profile">
              <FiGithub aria-hidden /> GitHub
            </MagneticButton>
            <MagneticButton href={profile.linkedin} variant="ghost" ariaLabel="LinkedIn profile">
              <FiLinkedin aria-hidden /> LinkedIn
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex justify-start lg:justify-end"
        >
          <StatusWidget />
        </motion.div>
      </div>
    </section>
  );
}
