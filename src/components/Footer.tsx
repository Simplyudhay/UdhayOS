import { useState } from "react";
import { profile } from "@/data/portfolio";
import { ScrambleText } from "./ui-kit";

export default function Footer() {
  const [clicks, setClicks] = useState(0);

  return (
    <footer className="relative border-t border-border px-6 py-12 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={() => setClicks((c) => c + 1)}
          aria-label="Hidden developer credits"
          className="flex items-center gap-2.5"
        >
          <span className="size-2.5 rounded-full bg-accent" />
          <span className="font-display text-sm font-bold tracking-[0.25em]">UDHAY OS</span>
        </button>

        <p className="font-mono text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. All systems nominal.
        </p>

        <div className="flex gap-4 font-mono text-[11px] text-muted-foreground">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
            <ScrambleText text="GITHUB" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
            <ScrambleText text="LINKEDIN" />
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-accent">
            <ScrambleText text="EMAIL" />
          </a>
        </div>
      </div>

      {clicks >= 5 && (
        <p className="mx-auto mt-8 max-w-6xl font-mono text-[11px] text-accent">
          // secret credits: designed &amp; engineered end-to-end by Udhayakumar R. Type "sudo" for
          clearance. Konami code enables retro mode.
        </p>
      )}
    </footer>
  );
}
