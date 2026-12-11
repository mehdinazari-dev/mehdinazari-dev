import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProject } from "@/lib/projects";
import { SITE } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.blurb,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.name} — ${SITE.name}`,
      description: project.blurb,
      url: `${SITE.url}/work/${project.slug}`,
      images: project.shot ? [{ url: project.shot.src, width: project.shot.width, height: project.shot.height, alt: project.shot.alt }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = PROJECTS.findIndex((p) => p.slug === project.slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    about: project.industry,
    description: project.blurb,
    url: `${SITE.url}/work/${project.slug}`,
    creator: { "@type": "Person", name: SITE.name, url: SITE.url },
    keywords: project.stack.join(", "),
    ...(project.url ? { sameAs: [project.url] } : {}),
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" style={{ paddingTop: "1.6rem" }}>
        <Link className="quiet-link" href="/work" style={{ fontSize: ".82rem", color: "var(--ink-faint)" }}>
          &larr; All work
        </Link>
      </nav>

      <header style={{ paddingBlock: "clamp(1.5rem, 4vw, 2.5rem) 0" }}>
        <p className="eyebrow">{project.kicker}</p>
        <h1 className="display h2-display" style={{ marginBottom: "1rem" }}>
          {project.name}
        </h1>
        <p className="meta" style={{ marginBottom: "1.5rem" }}>
          {project.place} &middot; {project.industry} &middot; {project.years}
        </p>
        <p className="lede">{project.brief}</p>

        {project.url && (
          <a
            className="link-out"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginTop: "1.5rem" }}
          >
            Visit {project.urlLabel} <span className="arrow" aria-hidden="true">&rarr;</span>
          </a>
        )}
        {project.note && (
          <p style={{ marginTop: "1.2rem", fontSize: ".85rem", color: "var(--ink-faint)" }}>{project.note}</p>
        )}
      </header>

      {project.shot && (
        <div className="shot" style={{ marginTop: "clamp(2rem, 5vw, 3rem)" }}>
          <Image
            src={project.shot.src}
            alt={project.shot.alt}
            width={project.shot.width}
            height={project.shot.height}
            priority
            sizes="(max-width: 1000px) 100vw, 1000px"
          />
        </div>
      )}

      <dl className="factgrid" style={{ marginTop: "clamp(2rem, 5vw, 3rem)" }}>
        {project.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="approach-head">
        <div className="sec-head">
          <h2 id="approach-head">How it was done</h2>
        </div>
        <div className="prose">
          {project.approach.map((p) => (
            <p key={p.slice(0, 30)}>{p}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="built-head">
        <div className="sec-head">
          <h2 id="built-head">What I built</h2>
        </div>
        <ul className="built">
          {project.built.map((b) => (
            <li key={b.lead}>
              <b>{b.lead}</b> {b.rest}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="stack-head">
        <div className="sec-head">
          <h2 id="stack-head">Stack</h2>
        </div>
        <div className="stack">
          {project.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </section>

      <section aria-labelledby="next-head">
        <div className="sec-head">
          <h2 id="next-head">Next project</h2>
        </div>
        <Link href={`/work/${next.slug}`} className="display" style={{ fontSize: "1.9rem", textDecoration: "none", display: "block" }}>
          {next.name} <span aria-hidden="true" style={{ color: "var(--accent)" }}>&rarr;</span>
        </Link>
        <p style={{ margin: ".5rem 0 0", color: "var(--ink-soft)", fontSize: ".95rem" }}>{next.blurb}</p>
      </section>
    </div>
  );
}
