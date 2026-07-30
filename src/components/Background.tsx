import { Suspense, lazy, useEffect, useState } from "react";

const SceneBackground = lazy(() => import("./three/SceneBackground"));

export default function Background() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setReady(true), 400);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute -left-40 top-[-10%] size-[36rem] rounded-full opacity-40 blur-[140px]"
        style={{ background: "var(--gradient-violet)" }}
      />
      <div
        className="absolute -right-32 top-[35%] size-[30rem] rounded-full opacity-25 blur-[150px]"
        style={{ background: "var(--gradient-primary)" }}
      />
      <div className="grid-lines absolute inset-0 opacity-30" />
      {ready && (
        <Suspense fallback={null}>
          <SceneBackground />
        </Suspense>
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/45 to-background/80" />
    </div>
  );
}
