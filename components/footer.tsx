import Link from "next/link";
import { siteDescription, siteName } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid" style={{ width: "100%" }}>
          <div>
            <div className="kicker">No signup document tools</div>
            <h3 style={{ marginBottom: "0.6rem" }}>{siteName}</h3>
            <p className="muted" style={{ maxWidth: "54ch", margin: 0 }}>
              {siteDescription} Built for quick tasks, strong trust signals, and room to grow into a real SEO and
              AdSense business.
            </p>
          </div>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
            <div>
              <div className="kicker">Company</div>
              <p>
                <Link href="/privacy">Privacy Policy</Link>
              </p>
              <p>
                <Link href="/terms">Terms</Link>
              </p>
              <p>
                <Link href="/contact">Contact</Link>
              </p>
            </div>
            <div>
              <div className="kicker">Monetization</div>
              <p className="muted">AdSense-ready layout with ad zones that stay outside the core upload flow.</p>
            </div>
            <div>
              <div className="kicker">Privacy</div>
              <p className="muted">Uploads are designed to expire quickly and download links stop working after expiry.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
