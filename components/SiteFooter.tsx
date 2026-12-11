import Link from "next/link";
import { SITE } from "@/lib/site";
import Email from "./Email";

export default function SiteFooter() {
  return (
    <footer style={{ marginTop: "clamp(3rem, 8vw, 5rem)", borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <div
          style={{
            paddingBlock: "2.5rem 3rem",
            display: "flex",
            flexWrap: "wrap",
            gap: "1.5rem 3rem",
            alignItems: "flex-start",
          }}
        >
          <div>
            <h2 className="display" style={{ fontSize: "1.6rem", marginBottom: ".4rem" }}>
              Available in Ottawa
            </h2>
            <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: ".93rem", maxWidth: "42ch" }}>
              Open work permit, so there is no sponsorship or LMIA to arrange. Happy to walk
              through any of these projects and what I decided, and why.
            </p>
          </div>

          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              flexDirection: "column",
              gap: ".4rem",
              fontSize: ".93rem",
            }}
          >
            <span
              style={{
                fontSize: ".72rem",
                letterSpacing: ".1em",
                textTransform: "uppercase",
                color: "var(--ink-faint)",
              }}
            >
              Get in touch
            </span>
            <Email className="quiet-link" />
            <a
              className="quiet-link"
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              {SITE.linkedinLabel}
            </a>
            <Link className="quiet-link" href="/contact">
              Contact page
            </Link>
          </div>
        </div>

        <p style={{ paddingBottom: "2.5rem", fontSize: ".78rem", color: "var(--ink-faint)", margin: 0 }}>
          Screenshots are of the live sites. Each project is linked so you can check it yourself.
          Built with Next.js and deployed on Vercel — the source of this page is itself a work sample.
        </p>
      </div>
    </footer>
  );
}
