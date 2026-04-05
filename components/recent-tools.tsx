"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getToolBySlug, type ToolSlug } from "@/lib/tools";

const storageKey = "docdazzle_recent_tools";

export function rememberToolUsage(tool: ToolSlug) {
  if (typeof window === "undefined") {
    return;
  }

  const current = JSON.parse(window.localStorage.getItem(storageKey) ?? "[]") as ToolSlug[];
  const next = [tool, ...current.filter((item) => item !== tool)].slice(0, 4);
  window.localStorage.setItem(storageKey, JSON.stringify(next));
}

export function RecentTools() {
  const [recent, setRecent] = useState<ToolSlug[]>([]);

  useEffect(() => {
    const stored = JSON.parse(window.localStorage.getItem(storageKey) ?? "[]") as ToolSlug[];
    setRecent(stored);
  }, []);

  if (!recent.length) {
    return null;
  }

  return (
    <section className="section">
      <div className="container">
        <div className="card info-card">
          <div className="kicker">Recent shortcuts</div>
          <h2 style={{ marginTop: "0.35rem" }}>Jump back into tools you already used</h2>
          <div className="recent-list">
            {recent.map((slug) => {
              const tool = getToolBySlug(slug);
              if (!tool) {
                return null;
              }

              return (
                <div className="recent-item" key={slug}>
                  <div className="mini-dot" />
                  <div>
                    <Link href={`/tool/${tool.slug}`} style={{ fontWeight: 700 }}>
                      {tool.name}
                    </Link>
                    <div className="muted">{tool.strapline}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
