import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Web designer in Ottawa with five years building and maintaining sites for small businesses. Open work permit, MSc in IT Management (E-Commerce), WordPress through React and Next.js.",
  alternates: { canonical: "/about" },
};

const CERTS = [
  { name: "Search Engine Optimization", issuer: "University of California, Davis", year: "2024" },
  { name: "Optimizing a Website for Google Search", issuer: "UC Davis / Coursera", year: "2021" },
  { name: "Career Essentials in Generative AI", issuer: "Microsoft", year: "2024" },
  { name: "Google Analytics Individual Qualification", issuer: "Google", year: "2023" },
  { name: "Become a Graphic Designer", issuer: "LinkedIn", year: "2021" },
];

export default function About() {
  return (
    <div className="wrap">
      <header style={{ paddingBlock: "clamp(2.5rem, 7vw, 4rem) 0" }}>
        <p className="eyebrow">About</p>
        <h1 className="display h2-display" style={{ marginBottom: "1.4rem" }}>
          Five years of small-business websites, and the habit of staying after launch.
        </h1>
      </header>

      <section aria-labelledby="story-head">
        <div className="sec-head">
          <h2 id="story-head">What I do</h2>
        </div>
        <div className="prose">
          <p>
            I design and build websites for owner-operated businesses — the kind where the person
            paying for the site is also the person who will have to use it on a Tuesday afternoon.
            That changes what a good site is. It has to look right, and it has to be something the
            owner can keep running without calling someone.
          </p>
          <p>
            Most of my work starts in <strong>WordPress</strong>, with Elementor, WooCommerce and
            custom child themes. Two of my current clients outgrew that, and in 2026 I rebuilt both
            — one as a <strong>React application</strong>, one on <strong>Next.js</strong>. Same
            content, same structure, a fraction of the response time.
          </p>
          <p>
            I design in <strong>Figma</strong> before I build: wireframes, type scale, colour,
            components. On one project I took that all the way from a blank canvas to a finished,
            deployed site, with no purchased theme deciding the layout.
          </p>
          <p>
            When I want to know what a technique really costs, I build it once without the
            framework. <strong>ILVINE</strong>, the concept store in my work, is a whole fashion
            storefront &mdash; scroll-driven product views, a lookbook and a working bag &mdash; in
            21&nbsp;KB of hand-written CSS and JavaScript, with nothing installed from npm.
          </p>
          <p>
            SEO is not a separate phase for me. Page structure, metadata, Core Web Vitals and
            hreflang for bilingual sites all get handled while the site is being made, because
            doing it afterwards costs more and works less well.
          </p>
          <p>
            I stay on afterwards. Two of my Canadian clients have been with me for two years
            now &mdash; updates, performance work, and the small changes a business actually needs
            that week.
          </p>
        </div>
      </section>

      <section aria-labelledby="facts-head">
        <div className="sec-head">
          <h2 id="facts-head">The practical details</h2>
        </div>
        <dl className="factgrid">
          <div>
            <dt>Based in</dt>
            <dd>Ottawa, ON</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>Open work permit</dd>
          </div>
          <div>
            <dt>Experience</dt>
            <dd>5 years</dd>
          </div>
          <div>
            <dt>Education</dt>
            <dd>MSc, IT Management</dd>
          </div>
        </dl>
        <p style={{ marginTop: "1.2rem", color: "var(--ink-soft)", fontSize: ".95rem", maxWidth: "var(--measure)" }}>
          The open work permit means any Canadian employer can hire me directly — no sponsorship,
          no LMIA, no waiting period. My master&rsquo;s is in Information Technology Management,
          with a specialism in e-commerce.
        </p>
      </section>

      <section aria-labelledby="skills-head">
        <div className="sec-head">
          <h2 id="skills-head">Tools</h2>
        </div>
        <div className="caps">
          <div>
            <h3>Modern web</h3>
            <p>React &middot; Next.js (App Router) &middot; Node.js &middot; Vite &middot; JavaScript &middot; HTML5 &middot; CSS3 &middot; Tailwind CSS &middot; Vercel</p>
          </div>
          <div>
            <h3>WordPress</h3>
            <p>Elementor &middot; WooCommerce &middot; WPML &middot; Custom child themes &middot; Rank Math</p>
          </div>
          <div>
            <h3>E-commerce</h3>
            <p>Shopify &middot; Liquid &middot; Shopify Markets &middot; WooCommerce &middot; Multi-currency</p>
          </div>
          <div>
            <h3>Design</h3>
            <p>Figma &middot; Responsive layout &middot; Bilingual &amp; RTL layouts &middot; Photoshop &middot; Illustrator &middot; Typography</p>
          </div>
          <div>
            <h3>Search &amp; analytics</h3>
            <p>Technical and on-page SEO &middot; hreflang &middot; Local SEO &middot; Core Web Vitals &middot; GA4 &middot; Search Console &middot; Looker Studio</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="langs-head">
        <div className="sec-head">
          <h2 id="langs-head">Languages</h2>
        </div>
        <p style={{ margin: 0, color: "var(--ink-soft)" }}>
          English — professional working proficiency &middot; Persian — native &middot; French — A2, in progress
        </p>
      </section>

      <section aria-labelledby="certs-head">
        <div className="sec-head">
          <h2 id="certs-head">Certifications</h2>
        </div>
        <div className="rows">
          {CERTS.map((c) => (
            <div className="row" key={c.name}>
              <div>
                <h3>{c.name}</h3>
              </div>
              <p>
                {c.issuer} &middot; {c.year}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="cta-head">
        <div className="sec-head">
          <h2 id="cta-head">Next</h2>
        </div>
        <p className="lede" style={{ marginBottom: "1.4rem" }}>
          The work is the better argument.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem" }}>
          <Link className="link-out" href="/work">
            See the projects <span className="arrow" aria-hidden="true">&rarr;</span>
          </Link>
          <Link className="link-out" href="/contact">
            Get in touch <span className="arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
