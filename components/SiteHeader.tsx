"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header
      style={{
        borderBottom: "1px solid var(--line)",
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "color-mix(in srgb, var(--bg) 88%, transparent)",
        backdropFilter: "saturate(1.4) blur(8px)",
      }}
    >
      <div
        className="wrap"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          minHeight: "3.5rem",
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "1rem",
            letterSpacing: "-.025em",
            textDecoration: "none",
            color: "var(--ink)",
            marginRight: "auto",
          }}
        >
          {SITE.name}
        </Link>

        <nav aria-label="Main">
          <ul
            style={{
              display: "flex",
              gap: "clamp(.75rem, 3vw, 1.6rem)",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {NAV.filter((n) => n.href !== "/").map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    style={{
                      fontSize: ".85rem",
                      fontWeight: 500,
                      textDecoration: "none",
                      color: active ? "var(--accent)" : "var(--ink-soft)",
                      borderBottom: active ? "1.5px solid var(--accent)" : "1.5px solid transparent",
                      paddingBottom: "2px",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
