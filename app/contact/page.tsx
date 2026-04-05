import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact and support page for DocDazzle."
};

export default function ContactPage() {
  return (
    <section className="section" style={{ paddingTop: "2rem" }}>
      <div className="container">
        <article className="card hero-panel">
          <div className="kicker">Contact</div>
          <h1 className="page-title">Need help or want to report a bad conversion?</h1>
          <p className="subhead">
            Add your support email, issue tracker, or help form here. For a real launch, route conversion-quality feedback
            into a support inbox and group issues by tool type.
          </p>
          <div className="meta-strip">
            <span className="meta-pill">support@your-domain.com</span>
            <span className="meta-pill">Response SLA: add your policy</span>
          </div>
        </article>
      </div>
    </section>
  );
}
