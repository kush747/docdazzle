import type { ToolDefinition } from "@/lib/tools";

export function FAQSection({ items, title = "FAQ" }: { items: ToolDefinition["faq"]; title?: string }) {
  return (
    <section className="card faq-card">
      <div className="kicker">{title}</div>
      <div className="faq-list">
        {items.map((item) => (
          <article key={item.question} className="faq-item">
            <h3 style={{ marginBottom: "0.45rem" }}>{item.question}</h3>
            <p className="muted" style={{ margin: 0 }}>
              {item.answer}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
