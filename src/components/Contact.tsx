import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMail, FiMapPin, FiLinkedin, FiInstagram, FiCheck } from "react-icons/fi";
import { profile } from "@/data/portfolio";
import { SectionHeading } from "./ui-kit";

type Errors = { name?: string; email?: string; message?: string };

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Enter your name";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "Enter a valid email";
    if (form.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Secure channel — ${form.name}`,
    )}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  const field =
    "w-full rounded-xl border border-glass-border bg-glass px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-accent";

  return (
    <section id="contact" className="relative px-6 py-28 md:px-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="09"
          title="Secure Channel"
          subtitle="Open a transmission. I read everything that arrives here."
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <form onSubmit={submit} className="glass-panel relative overflow-hidden p-6 md:p-8" noValidate>
            <div
              className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-20 opacity-20"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, oklch(0.55 0.24 293 / 55%), transparent)",
              }}
            />
            <p className="mb-6 font-mono text-[10px] tracking-[0.25em] text-accent">
              TRANSMISSION FORM · ENCRYPTED
            </p>

            <div className="space-y-4">
              <div>
                <label htmlFor="c-name" className="mb-1.5 block font-mono text-[11px] text-muted-foreground">
                  IDENTIFIER
                </label>
                <input
                  id="c-name"
                  className={field}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="c-email" className="mb-1.5 block font-mono text-[11px] text-muted-foreground">
                  RETURN ADDRESS
                </label>
                <input
                  id="c-email"
                  type="email"
                  className={field}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@domain.com"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="c-msg" className="mb-1.5 block font-mono text-[11px] text-muted-foreground">
                  PAYLOAD
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  className={field}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What are you building?"
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glow mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-primary-foreground"
              style={{ background: "var(--gradient-primary)" }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {sent ? (
                  <motion.span
                    key="ok"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="flex items-center gap-2"
                  >
                    <FiCheck aria-hidden /> Transmission opened
                  </motion.span>
                ) : (
                  <motion.span key="send" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    Transmit message
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </form>

          <div className="space-y-3">
            {[
              { icon: FiMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
              { icon: FiLinkedin, label: "LinkedIn", value: "@simplyudhay", href: profile.linkedin },
              { icon: FiInstagram, label: "Instagram", value: "@simplyudhay", href: profile.instagram },
              { icon: FiMapPin, label: "Location", value: profile.location, href: undefined },
            ].map((c) => {
              const Icon = c.icon;
              const inner = (
                <>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-glass-border text-accent">
                    <Icon aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-widest text-muted-foreground">
                      {c.label.toUpperCase()}
                    </span>
                    <span className="block truncate text-sm">{c.value}</span>
                  </span>
                </>
              );
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="glass-panel flex items-center gap-4 p-4 transition-colors hover:border-accent/40"
                >
                  {inner}
                </a>
              ) : (
                <div key={c.label} className="glass-panel flex items-center gap-4 p-4">
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
