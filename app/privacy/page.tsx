import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How DocDazzle handles uploads, expiry windows, analytics, and ad-related data."
};

export default function PrivacyPage() {
  return (
    <section className="section" style={{ paddingTop: "2rem" }}>
      <div className="container">
        <article className="card hero-panel">
          <div className="kicker">Privacy</div>
          <h1 className="page-title">Privacy policy</h1>
          <p className="subhead">
            This starter build is designed around short-lived uploads, minimal data retention, and transparent messaging
            around file handling and ad monetization.
          </p>
          <div className="grid" style={{ gap: "1.25rem", marginTop: "1.5rem" }}>
            <div>
              <h2>Files</h2>
              <p className="muted">
                Uploaded files are intended for temporary processing only and are set to expire quickly after the job is
                completed. In this starter implementation, job state lives in memory.
              </p>
            </div>
            <div>
              <h2>Analytics</h2>
              <p className="muted">
                The product plan includes event tracking for uploads, completions, failures, downloads, and recommendation
                clicks. Add your analytics provider only after updating this page with exact data details.
              </p>
            </div>
            <div>
              <h2>Ads</h2>
              <p className="muted">
                Google AdSense or similar ad networks should only be enabled after adding any required cookie consent and
                disclosure flows for your target regions.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
