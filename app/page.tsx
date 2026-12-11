import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";
import Stage from "@/components/Stage";
import Tile from "@/components/Tile";
import Reveal from "@/components/Reveal";

const STACK = [
  "WordPress",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "WooCommerce",
  "Elementor",
  "Figma",
  "Vite",
  "Technical SEO",
];

const SERVICES = [
  {
    n: "01",
    h: "Design",
    p: "Wireframes and UI in Figma, then the build. Responsive down to phone width, and tested there rather than assumed.",
  },
  {
    n: "02",
    h: "Build",
    p: "WordPress with Elementor, WooCommerce and custom child themes. Shopify in Liquid for retail. React and Next.js where a site has outgrown either.",
  },
  {
    n: "03",
    h: "Find",
    p: "On-page and technical SEO built in as the site is made: page structure, metadata, Core Web Vitals, local search, hreflang for bilingual sites.",
  },
  {
    n: "04",
    h: "Keep running",
    p: "Two of these sites have been on maintenance with me for two years. Updates, performance, and the small changes an owner needs that week.",
  },
];

export default function Home() {
  return (
    <>
      <Stage>
        <Link className="pill" href="/contact">
          <span className="dot" aria-hidden="true" />
          Ottawa, Ontario &mdash; open to work
        </Link>

        <h1 className="mega">
          Websites small businesses
          <br />
          can <span className="grad">actually run.</span>
        </h1>

        <p className="stage-lede">
          I&rsquo;m Mehdi Nazari. I design and build sites for owner-operated businesses &mdash;
          then stay on to maintain them. Most start in <strong>WordPress</strong>; two of mine now
          run on <strong>React and Next.js</strong>.
        </p>

        <div className="cta-row">
          <Link className="btn btn-solid" href="/work">
            See the work <span className="arrow" aria-hidden="true">&rarr;</span>
          </Link>
          <Link className="btn btn-ghost" href="/contact">
            Start a project
          </Link>
        </div>

        <ul className="proof">
          <li>
            <b>8</b> projects built
          </li>
          <li>
            <b>2</b> years of continuous maintenance
          </li>
          <li>Ottawa &middot; Montr&eacute;al &middot; Toronto &middot; overseas</li>
        </ul>
      </Stage>

      {/* The stack, on a loop. Duplicated so the track meets itself. */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...STACK, ...STACK].map((s, i) => (
            <span key={`${s}-${i}`}>{s}</span>
          ))}
        </div>
      </div>

      <section className="block" aria-labelledby="work-head">
        <div className="wrap wide">
          <Reveal className="sec-lead">
            <div>
              <p className="num">01 &mdash; Selected work</p>
              <h2 id="work-head">Eight builds, and what each one had to solve.</h2>
            </div>
            <p>
              Real estate, retail, e-commerce, technical training and B2B &mdash; in Ottawa,
              Montr&eacute;al, Toronto and overseas. Two of them I still maintain today.
            </p>
          </Reveal>

          <div className="deck">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.slug} delay={Math.min(i, 3) * 70}>
                <Tile project={p} priority={i === 0} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} style={{ marginTop: "2rem" }}>
            <Link className="btn btn-ghost" href="/work" style={{ borderColor: "var(--line)", color: "var(--ink)" }}>
              All work <span className="arrow" aria-hidden="true">&rarr;</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }} aria-labelledby="do-head">
        <div className="wrap wide">
          <Reveal className="sec-lead">
            <div>
              <p className="num">02 &mdash; What I do</p>
              <h2 id="do-head">Design, build, get it found, keep it running.</h2>
            </div>
            <p>
              One person across the whole job, which is usually what an owner-operated business
              needs &mdash; one number to call, and no handover between three agencies.
            </p>
          </Reveal>

          <Reveal className="depth" delay={80}>
            {SERVICES.map((s) => (
              <div key={s.n}>
                <span className="n">{s.n}</span>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="band" aria-labelledby="cta-head">
        <span className="ghostmark" aria-hidden="true">
          {SITE.name}
        </span>
        <div className="wrap">
          <Reveal>
            <h2 id="cta-head">
              Got a site that needs <span className="grad">rebuilding?</span>
            </h2>
            <p>
              Tell me what the business does and what the site is failing to do. I&rsquo;ll tell you
              what I&rsquo;d change, whether or not you hire me for it.
            </p>
            <div className="cta-row" style={{ justifyContent: "center" }}>
              <Link className="btn btn-solid" href="/contact">
                Start a conversation <span className="arrow" aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                className="btn btn-ghost"
                href="/about"
                style={{ borderColor: "var(--line)", color: "var(--ink)" }}
              >
                More about me
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
