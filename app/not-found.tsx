import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap" style={{ paddingBlock: "clamp(4rem, 12vw, 8rem)" }}>
      <p className="eyebrow">404</p>
      <h1 className="display h2-display" style={{ marginBottom: "1.2rem" }}>
        That page isn&rsquo;t here.
      </h1>
      <p className="lede" style={{ marginBottom: "1.8rem" }}>
        The link may be old, or I may have moved something. The work is all still here.
      </p>
      <Link className="link-out" href="/work">
        Go to the projects <span className="arrow" aria-hidden="true">&rarr;</span>
      </Link>
    </div>
  );
}
