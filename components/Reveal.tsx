"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fades a block in the first time it comes near the viewport.
 * Visible immediately if the browser has no IntersectionObserver, so the
 * content is never hidden behind a feature that failed to load.
 */
export default function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
  style,
  ...rest
}: {
  children: React.ReactNode;
  delay?: number;
  as?: "div" | "section" | "li" | "article";
  className?: string;
  style?: React.CSSProperties;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`reveal${shown ? " in" : ""}${className ? " " + className : ""}`}
      style={{ ...style, transitionDelay: shown ? `${delay}ms` : undefined }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
