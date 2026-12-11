"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Project } from "@/lib/projects";

const MAX_TILT = 7; /* degrees — enough to read as depth, not enough to distort the screenshot */

/**
 * A project card that tips towards the pointer and lights up where it sits.
 * Fine pointers only: on a touch screen it is a flat card, which is what a
 * thumb wants anyway.
 */
export default function Tile({ project, priority }: { project: Project; priority?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);

  /* "2024 – present" is too wide for a pill; "Multi-year engagement" far too wide. */
  const tag = project.years.replace(/\s*–\s*present/, "–now").replace(/ engagement$/, "");

  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX_TILT}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX_TILT}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <Link
      ref={ref}
      href={`/work/${project.slug}`}
      className="tile"
      onPointerMove={move}
      onPointerLeave={reset}
      aria-label={`${project.name} — case study`}
    >
      <div className={`tile-media${project.shot ? "" : " tile-blank"}`}>
        {project.shot ? (
          <Image
            src={project.shot.src}
            alt={project.shot.alt}
            width={project.shot.width}
            height={project.shot.height}
            priority={priority}
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
          />
        ) : (
          <span className="initial" aria-hidden="true">{project.name.charAt(0)}</span>
        )}
        <span className="tag">{tag}</span>
      </div>

      <div className="tile-body">
        <h3>{project.name}</h3>
        <p className="sub">
          {project.kicker} &middot; {project.place}
        </p>
        <p className="say">{project.blurb}</p>
        <span className="tile-foot">
          Case study <span className="arrow" aria-hidden="true">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}
