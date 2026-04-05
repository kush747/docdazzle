import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ad-slot";
import { FAQSection } from "@/components/faq-section";
import { UploadWorkbench } from "@/components/upload-workbench";
import { adsConfig } from "@/lib/ads";
import { getBaseUrl, siteName } from "@/lib/site";
import { getToolBySlug, tools } from "@/lib/tools";

type ToolPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {};
  }

  return {
    title: tool.name,
    description: tool.seoDescription,
    alternates: {
      canonical: `${getBaseUrl()}/tool/${tool.slug}`
    },
    openGraph: {
      title: `${tool.name} | ${siteName}`,
      description: tool.seoDescription,
      url: `${getBaseUrl()}/tool/${tool.slug}`
    }
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const relatedTools = tool.related
    .map((related) => getToolBySlug(related))
    .filter((relatedTool): relatedTool is NonNullable<typeof relatedTool> => Boolean(relatedTool));

  return (
    <>
      <section className="section" style={{ paddingTop: "2rem" }}>
        <div className="container">
          <div className="grid" style={{ gap: "1.25rem" }}>
            <div className="card hero-panel">
              <div className="kicker">{tool.shortLabel}</div>
              <h1 className="page-title">{tool.name}</h1>
              <p className="subhead">{tool.description}</p>
              <div className="meta-strip">
                <span className="meta-pill">Accepted: {tool.acceptedExtensions.join(", ")}</span>
                <span className="meta-pill">{tool.acceptsMultiple ? "Multi-file flow" : "Single-file flow"}</span>
                <span className="meta-pill">No account required</span>
              </div>
            </div>

            <UploadWorkbench tool={tool} relatedTools={relatedTools} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container content-grid grid">
          <article className="card info-card">
            <div className="kicker">How it works</div>
            <h2 style={{ marginTop: "0.35rem" }}>Three simple steps, no dead ends</h2>
            <ol className="mini-list" style={{ paddingLeft: 0, listStyle: "none" }}>
              {tool.steps.map((step) => (
                <li className="mini-item" key={step}>
                  <span className="mini-dot" />
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </article>

          <AdSlot placement={adsConfig.toolSidebar} />

          <article className="card info-card">
            <div className="kicker">Related tools</div>
            <h2 style={{ marginTop: "0.35rem" }}>Keep the workflow moving</h2>
            <div className="recommendation-grid grid">
              {relatedTools.map((relatedTool) => (
                <Link key={relatedTool.slug} href={`/tool/${relatedTool.slug}`} className="button-secondary">
                  {relatedTool.name}
                </Link>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FAQSection items={tool.faq} title="Tool FAQ" />
        </div>
      </section>
    </>
  );
}
