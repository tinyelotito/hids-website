"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Phase = "idle" | "loading" | "done";

/**
 * Thin gold progress line at the top of the window while a new page loads,
 * so a click always gets immediate visual feedback.
 */
export function NavigationProgress() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");

  // Start when an internal link to another page is clicked.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (
        !anchor ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      )
        return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      setPhase("loading");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Finish when the new page is shown.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPhase((p) => (p === "loading" ? "done" : p));
  }, [pathname]);

  useEffect(() => {
    if (phase === "done") {
      const timer = setTimeout(() => setPhase("idle"), 500);
      return () => clearTimeout(timer);
    }
    if (phase === "loading") {
      // Safety net: never leave the bar hanging.
      const timer = setTimeout(() => setPhase("done"), 10000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-0.5"
    >
      <div
        className="h-full origin-left bg-gold"
        style={{
          transform: `scaleX(${phase === "idle" ? 0 : phase === "loading" ? 0.85 : 1})`,
          opacity: phase === "idle" ? 0 : 1,
          transition:
            phase === "loading"
              ? "transform 8s cubic-bezier(0.08, 0.8, 0.2, 1), opacity 150ms"
              : phase === "done"
                ? "transform 200ms ease-out, opacity 300ms ease 250ms"
                : "none",
        }}
      />
    </div>
  );
}
