import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="container">
        <div className="not-found-inner">

          <div className="kicker">
            404 / Page not found
          </div>

          <h1>
            Looks like this path{" "}
            <strong>doesn&apos;t lead anywhere.</strong>
          </h1>

          <p>
            The page may have moved, the link may be outdated,
            or you may have wandered a little too far into the system.
          </p>

          <div className="not-found-actions">
            <Link href="/">
              Back home →
            </Link>

            <Link href="/#work">
              View selected work
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}