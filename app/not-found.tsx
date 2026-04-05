import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: "2rem" }}>
      <div className="container">
        <article className="card hero-panel">
          <div className="kicker">Not found</div>
          <h1 className="page-title">That page drifted out of the document stack.</h1>
          <p className="subhead">Head back to the homepage and open one of the core tools from there.</p>
          <div className="button-row">
            <Link href="/" className="button-primary">
              Go home
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
