import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { RecentTools } from "@/components/recent-tools";
import { ToolCard } from "@/components/tool-card";
import { adsConfig } from "@/lib/ads";
import { featuredTools } from "@/lib/tools";

const valuePoints = [
  "No signup wall between upload and download",
  "Short-lived files with clear privacy messaging",
  "Tool-specific SEO pages that can rank independently",
  "Monetization-ready ad slots away from the core flow"
];

const growthIdeas = [
  "Use post-download recommendations to keep users moving between tools.",
  "Build tool-specific FAQs so pages rank for long-tail search queries.",
  "Add premium limits later without forcing accounts on day one."
];

export default function HomePage() {
  return (
    <>
      <section className="section" style={{ paddingTop: "2rem" }}>
        <div className="container hero-grid">
          <div className="card hero-panel">
            <span className="eyebrow">Fast / Safe / No signup</span>
            <h1 className="headline">Document tools people keep coming back to.</h1>
            <p className="subhead">
              Convert PDFs, Word files, and images in a clean, trust-first flow designed for students and office users.
              Built to be easy for beginners to operate and ready for SEO and AdSense growth.
            </p>
            <div className="button-row">
              <Link href="/tool/pdf-to-word" className="button-primary">
                Start with PDF to Word
              </Link>
              <Link href="#all-tools" className="button-secondary">
                See all tools
              </Link>
            </div>
            <div className="meta-strip">
              <span className="meta-pill">Server-side jobs</span>
              <span className="meta-pill">Beginner-friendly UI</span>
              <span className="meta-pill">Revenue-ready layout</span>
            </div>
          </div>

          <div className="card stats-panel">
            <div>
              <div className="kicker">Why this product shape works</div>
              <h2 style={{ margin: "0.45rem 0 0.75rem" }}>Utility traffic is earned by trust, speed, and repeat use.</h2>
              <p className="muted" style={{ margin: 0 }}>
                This starter app leans into the habits that matter: clear promises, quick uploads, direct downloads, and
                strong internal linking between tools.
              </p>
            </div>
            <div className="stat">
              <div className="stat-number">6</div>
              <div className="muted">core tools ready for MVP launch</div>
            </div>
            <div className="stat">
              <div className="stat-number">0</div>
              <div className="muted">sign-up steps before a user can get value</div>
            </div>
            <div className="stat">
              <div className="stat-number">15m</div>
              <div className="muted">default file expiry window for privacy-first handling</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="all-tools">
        <div className="container">
          <div style={{ marginBottom: "1.5rem" }}>
            <div className="kicker">Core tools</div>
            <h2 className="page-title">Everything important stays one click away</h2>
            <p className="subhead">
              Each tool has its own landing page, focused upload experience, trust messaging, FAQ block, and related tool
              suggestions to increase repeat usage.
            </p>
          </div>

          <div className="grid tool-grid">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container content-grid grid">
          <article className="card info-card">
            <div className="kicker">User trust</div>
            <h2 style={{ marginTop: "0.35rem" }}>The best growth feature is making people feel safe uploading.</h2>
            <ul className="trust-list">
              {valuePoints.map((point) => (
                <li className="trust-item" key={point}>
                  <span className="trust-dot" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <AdSlot placement={adsConfig.homeHero} />

          <article className="card info-card">
            <div className="kicker">Growth ideas</div>
            <h2 style={{ marginTop: "0.35rem" }}>Built for usage loops instead of one-and-done visits</h2>
            <ul className="trust-list">
              {growthIdeas.map((idea) => (
                <li className="trust-item" key={idea}>
                  <span className="trust-dot" />
                  <span>{idea}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <RecentTools />
    </>
  );
}
