import Link from "next/link";
import { siteName } from "@/lib/site";
import { tools } from "@/lib/tools";

export function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">D</span>
          <span>{siteName}</span>
        </Link>

        <nav className="nav" aria-label="Primary">
          {tools.slice(0, 4).map((tool) => (
            <Link key={tool.slug} href={`/tool/${tool.slug}`}>
              {tool.shortLabel}
            </Link>
          ))}
          <Link href="/privacy">Privacy</Link>
        </nav>
      </div>
    </header>
  );
}
