import Link from "next/link";
import type { ToolDefinition } from "@/lib/tools";

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  return (
    <article className="card tool-card">
      <div className="tool-icon">{tool.icon}</div>
      <div>
        <h3 style={{ marginBottom: "0.5rem" }}>{tool.name}</h3>
        <p className="muted" style={{ margin: 0 }}>
          {tool.strapline}
        </p>
      </div>
      <div className="meta-strip" style={{ marginTop: "auto" }}>
        <span className="meta-pill">{tool.acceptsMultiple ? "Multi-file" : "Single file"}</span>
        <span className="meta-pill">{tool.recommendedOutput}</span>
      </div>
      <Link href={`/tool/${tool.slug}`} className="button-secondary">
        Open tool
      </Link>
    </article>
  );
}
