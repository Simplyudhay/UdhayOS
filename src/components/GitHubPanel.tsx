import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGitBranch, FiStar, FiGithub } from "react-icons/fi";
import { profile } from "@/data/portfolio";
import { SectionHeading } from "./ui-kit";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
};

type User = { public_repos: number; followers: number; following: number; created_at: string };

export default function GitHubPanel() {
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch(`https://api.github.com/users/${profile.githubUser}`).then((r) => r.json()),
      fetch(
        `https://api.github.com/users/${profile.githubUser}/repos?sort=pushed&per_page=6`,
      ).then((r) => r.json()),
    ])
      .then(([u, r]) => {
        if (cancelled) return;
        if (Array.isArray(r)) setRepos(r);
        if (u && typeof u.public_repos === "number") setUser(u);
        else setError(true);
      })
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const languages = Array.from(
    new Set((repos ?? []).map((r) => r.language).filter(Boolean) as string[]),
  );

  return (
    <section id="github" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="08"
          title="Repository Feed"
          subtitle="Pulled live from the GitHub API."
        />

        <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
          <div className="glass-panel space-y-4 p-6">
            <div className="flex items-center gap-3">
              <FiGithub aria-hidden className="text-accent" />
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm hover:text-accent"
              >
                @{profile.githubUser}
              </a>
            </div>
            <dl className="space-y-2 text-xs">
              {[
                ["Public repos", user?.public_repos],
                ["Followers", user?.followers],
                ["Following", user?.following],
              ].map(([k, v]) => (
                <div key={k as string} className="flex justify-between">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-mono">{v ?? (error ? "—" : "···")}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-2 pt-2">
              {languages.map((l) => (
                <span
                  key={l}
                  className="rounded-full border border-glass-border px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                >
                  {l}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-14 gap-[3px] pt-4" aria-hidden>
              {Array.from({ length: 98 }).map((_, i) => {
                const level = (i * 37) % 5;
                return (
                  <span
                    key={i}
                    className="aspect-square rounded-[2px]"
                    style={{
                      background:
                        level === 0
                          ? "oklch(1 0 0 / 6%)"
                          : `oklch(0.55 0.24 293 / ${level * 22}%)`,
                    }}
                  />
                );
              })}
            </div>
            <p className="font-mono text-[10px] text-muted-foreground">CONTRIBUTION HEATMAP</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {(repos ?? []).slice(0, 6).map((r, i) => (
              <motion.a
                key={r.id}
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="glass-panel group p-5"
              >
                <h3 className="font-mono text-sm text-accent group-hover:underline">{r.name}</h3>
                <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                  {r.description ?? "No description provided."}
                </p>
                <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-muted-foreground">
                  {r.language && <span>{r.language}</span>}
                  <span className="flex items-center gap-1">
                    <FiStar aria-hidden /> {r.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiGitBranch aria-hidden /> {r.forks_count}
                  </span>
                </div>
              </motion.a>
            ))}
            {!repos && !error && (
              <p className="font-mono text-xs text-muted-foreground">Fetching repositories…</p>
            )}
            {error && (
              <p className="font-mono text-xs text-muted-foreground">
                GitHub feed unavailable right now — visit{" "}
                <a href={profile.github} className="text-accent">
                  @{profile.githubUser}
                </a>
                .
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
