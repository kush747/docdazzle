import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms and acceptable usage notes for the DocDazzle tool platform."
};

export default function TermsPage() {
  return (
    <section className="section" style={{ paddingTop: "2rem" }}>
      <div className="container">
        <article className="card hero-panel">
          <div className="kicker">Terms</div>
          <h1 className="page-title">Terms of use</h1>
          <p className="subhead">
            Use the platform responsibly, upload only documents you have the right to process, and do not rely on the
            starter conversion adapter for sensitive production workflows until a hardened provider is connected.
          </p>
          <div className="grid" style={{ gap: "1.25rem", marginTop: "1.5rem" }}>
            <div>
              <h2>Acceptable use</h2>
              <p className="muted">
                Users are responsible for the content they upload and for complying with local law, privacy requirements,
                and intellectual property obligations.
              </p>
            </div>
            <div>
              <h2>No guarantees</h2>
              <p className="muted">
                Conversion quality can vary depending on the provider used behind the processing layer. Review output before
                submitting important documents.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
