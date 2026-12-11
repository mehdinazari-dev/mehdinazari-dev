import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Eight client and personal projects: real estate, Shopify and WooCommerce retail, an online engineering academy, a Next.js service platform and a no-framework fashion concept store. Screenshots, stack and live links.",
  alternates: { canonical: "/work" },
};

export default function WorkIndex() {
  return (
    <div className="wrap">
      <header style={{ paddingBlock: "clamp(2.5rem, 7vw, 4rem) 0" }}>
        <p className="eyebrow">Work</p>
        <h1 className="display h2-display" style={{ marginBottom: "1.2rem" }}>
          Eight projects, and what each one had to solve.
        </h1>
        <p className="lede">
          Client sites and one of my own. Every number on these pages was measured on the live
          site, and every project that is public is linked so you can check it yourself.
        </p>
      </header>

      <div className="sec-head" style={{ marginTop: "clamp(2rem, 5vw, 3rem)" }}>
        <h2>All projects</h2>
        <span className="note">{PROJECTS.length} total</span>
      </div>

      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "clamp(2rem, 5vw, 3rem)" }}>
        {PROJECTS.map((p) => (
          <li key={p.slug}>
            <article className="work-card">
              {p.shot ? (
                <Link href={`/work/${p.slug}`} className="shot" style={{ display: "block" }}>
                  <Image
                    src={p.shot.src}
                    alt={p.shot.alt}
                    width={p.shot.width}
                    height={p.shot.height}
                    sizes="(max-width: 720px) 100vw, 420px"
                  />
                </Link>
              ) : (
                <div className="shot no-shot" aria-hidden="true">
                  <span>{p.name.slice(0, 1)}</span>
                </div>
              )}

              <div>
                <h3 className="display" style={{ fontSize: "1.45rem", fontWeight: 500, marginBottom: ".4rem" }}>
                  <Link href={`/work/${p.slug}`} style={{ textDecoration: "none" }}>
                    {p.name}
                  </Link>
                </h3>
                <p className="meta" style={{ marginBottom: ".9rem" }}>
                  <b>{p.kicker}</b> &middot; {p.place} &middot; {p.years}
                </p>
                <p style={{ margin: "0 0 1rem", color: "var(--ink-soft)", fontSize: ".95rem" }}>{p.blurb}</p>
                <div className="stack" style={{ marginBottom: "1.1rem" }}>
                  {p.stack.slice(0, 4).map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <Link className="link-out" href={`/work/${p.slug}`}>
                  Read the case study <span className="arrow" aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
