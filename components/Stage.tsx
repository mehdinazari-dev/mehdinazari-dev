"use client";

import { useEffect, useRef } from "react";

/**
 * The hero. Publishes scroll progress as --sy (0 at the top, 1 once the
 * stage has scrolled past) so the background layers can drift at their
 * own rates. Written to one custom property per frame, nothing else.
 */
export default function Stage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const h = el.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, window.scrollY / h));
      el.style.setProperty("--sy", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className="stage">
      <div className="aurora" aria-hidden="true" />
      <div className="dust" aria-hidden="true" />
      <div className="floor" aria-hidden="true" />
      <div className="wrap">{children}</div>
    </section>
  );
}
