import type { Metadata } from "next";
import Link from "next/link";
import Email from "@/components/Email";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mehdi Nazari, web designer in Ottawa, Ontario. Available for employment and freelance work — open work permit, no LMIA required.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <div className="wrap">
      <header style={{ paddingBlock: "clamp(2.5rem, 7vw, 4rem) 0" }}>
        <p className="eyebrow">Contact</p>
        <h1 className="display h2-display" style={{ marginBottom: "1.4rem" }}>
          Tell me what the site has to do, and I&rsquo;ll tell you how I&rsquo;d build it.
        </h1>
        <p className="lede">
          I&rsquo;m in Ottawa and open to employment as well as freelance work. If you&rsquo;re
          hiring: I hold an open work permit, so there is no sponsorship or LMIA to arrange and no
          waiting period.
        </p>
      </header>

      <section aria-labelledby="reach-head">
        <div className="sec-head">
          <h2 id="reach-head">Where to reach me</h2>
        </div>
        <div className="rows">
          <div className="row">
            <div>
              <h3>Email</h3>
              <p className="meta" style={{ marginTop: ".15rem" }}>Best for a first message</p>
            </div>
            <p>
              <Email className="quiet-link" />
              <noscript> Email is shown with JavaScript on. LinkedIn works either way.</noscript>
            </p>
          </div>
          <div className="row">
            <div>
              <h3>LinkedIn</h3>
              <p className="meta" style={{ marginTop: ".15rem" }}>Full work history</p>
            </div>
            <p>
              <a className="quiet-link" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                {SITE.linkedinLabel}
              </a>
            </p>
          </div>
          <div className="row">
            <div>
              <h3>Location</h3>
              <p className="meta" style={{ marginTop: ".15rem" }}>On site or remote</p>
            </div>
            <p>Ottawa, Ontario &mdash; available on site in the National Capital Region.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="hiring-head">
        <div className="sec-head">
          <h2 id="hiring-head">If you&rsquo;re hiring</h2>
        </div>
        <ul className="built">
          <li>
            <b>Open work permit</b> — eligible to work for any Canadian employer. No sponsorship,
            no LMIA.
          </li>
          <li>
            <b>Five years</b> designing, building and maintaining client websites.
          </li>
          <li>
            <b>Available</b> for full-time, part-time or contract work in Ottawa.
          </li>
          <li>
            <b>References</b> available from current clients on request.
          </li>
        </ul>
        <p style={{ marginTop: "1.6rem" }}>
          <Link className="link-out" href="/work">
            See the work first <span className="arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </p>
      </section>
    </div>
  );
}
