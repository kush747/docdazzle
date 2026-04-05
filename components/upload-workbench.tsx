"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { rememberToolUsage } from "@/components/recent-tools";
import type { ToolDefinition } from "@/lib/tools";

type PublicJob = {
  id: string;
  status: "queued" | "processing" | "completed" | "failed" | "expired";
  failureReason?: string;
  outputFile?: {
    fileName: string;
    mimeType: string;
    size: number;
  };
  recommendationSlugs: string[];
  expiresAt: string;
};

function formatBytes(size: number) {
  if (size < 1024 * 1024) {
    return `${Math.max(1, Math.round(size / 1024))} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function buildHints(tool: ToolDefinition, files: File[]) {
  const hints: string[] = [];
  const totalSize = files.reduce((sum, file) => sum + file.size, 0);

  if (tool.slug === "pdf-to-word" && files[0]?.name.toLowerCase().includes("scan")) {
    hints.push("This file looks like a scan. OCR may be needed for the best editable result.");
  }

  if (totalSize > 10 * 1024 * 1024) {
    hints.push("Large uploads may take longer. This is a good place to enforce premium limits later.");
  }

  if (tool.slug === "merge-pdf" && files.length > 1) {
    hints.push("Your files will merge in the same order they appear here.");
  }

  if (tool.slug === "word-to-pdf") {
    hints.push("After conversion, the app will recommend compressing the new PDF for easier sharing.");
  }

  if (tool.slug === "image-to-pdf" && files.length > 1) {
    hints.push("Multi-image uploads work well for assignment scans and phone photo bundles.");
  }

  return hints;
}

export function UploadWorkbench({ tool, relatedTools }: { tool: ToolDefinition; relatedTools: ToolDefinition[] }) {
  const [files, setFiles] = useState<File[]>([]);
  const [job, setJob] = useState<PublicJob | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hints = useMemo(() => buildHints(tool, files), [tool, files]);

  useEffect(() => {
    if (!job?.id || !["queued", "processing"].includes(job.status)) {
      return;
    }

    const interval = window.setInterval(async () => {
      const response = await fetch(`/api/jobs/${job.id}`);
      if (!response.ok) {
        return;
      }

      const nextJob = (await response.json()) as PublicJob;
      setJob(nextJob);
    }, 1400);

    return () => window.clearInterval(interval);
  }, [job?.id, job?.status]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!files.length) {
      setError("Please choose at least one file before starting.");
      return;
    }

    if (!tool.acceptsMultiple && files.length > 1) {
      setError("This tool only supports one file at a time.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    rememberToolUsage(tool.slug);

    try {
      const body = new FormData();
      body.append("tool", tool.slug);
      files.forEach((file) => body.append("files", file));

      const response = await fetch("/api/jobs", {
        method: "POST",
        body
      });

      const nextJob = (await response.json()) as PublicJob & { error?: string };
      if (!response.ok) {
        throw new Error(nextJob.error || "Unable to start the conversion job.");
      }

      setJob(nextJob);
    } catch (submissionError) {
      const message = submissionError instanceof Error ? submissionError.message : "Unable to start job.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const removeFile = (index: number) => {
    setFiles((previous) => previous.filter((_, i) => i !== index));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const clearFiles = () => {
    setFiles([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const statusClass =
    error || job?.status === "failed" || job?.status === "expired"
      ? "status-error"
      : job?.status === "processing"
        ? "status-processing"
        : job?.status === "completed"
          ? "status-success"
          : "status-idle";

  return (
    <div className="upload-layout">
      <section className="card upload-card">
        <div className="kicker">Step 1 / Upload</div>
        <h2 style={{ marginTop: "0.4rem" }}>{tool.name}</h2>
        <p className="muted">{tool.description}</p>

        <form onSubmit={onSubmit} className="grid" style={{ gap: "1rem" }}>
          <div className="upload-dropzone">
            <strong>Drop files here or choose from your device.</strong>
            <div className="muted" style={{ marginTop: "0.45rem" }}>
              Accepted: {tool.acceptedExtensions.join(", ")} {tool.acceptsMultiple ? "/ Multi-file supported" : ""}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept={tool.acceptedExtensions.join(",")}
              multiple={tool.acceptsMultiple}
              onChange={(event) => setFiles((previous) => [...previous, ...Array.from(event.target.files ?? [])])}
            />
          </div>

          {!!files.length && (
            <div className="file-list">
              {files.map((file, index) => (
                <div className="file-item" key={`${file.name}-${file.size}-${index}`}>
                  <div>
                    <strong>{file.name}</strong>
                    <div className="muted">{formatBytes(file.size)}</div>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                    <span className="meta-pill">{file.type || "Local file"}</span>
                    <button
                      type="button"
                      className="button-secondary"
                      style={{ padding: "0.15rem 0.5rem", fontSize: "0.75rem" }}
                      onClick={() => removeFile(index)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!!hints.length && (
            <div className="card info-card" style={{ boxShadow: "none" }}>
              <div className="kicker">Smart hints</div>
              <ul className="mini-list">
                {hints.map((hint) => (
                  <li className="mini-item" key={hint}>
                    <span className="mini-dot" />
                    <span>{hint}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={`status-banner ${statusClass}`}>
            {error && <span>{error}</span>}
            {!error && !job && <span>Ready when you are. Upload a file and start the job.</span>}
            {!error && job?.status === "queued" && <span>Job created. Your file is waiting in the queue.</span>}
            {!error && job?.status === "processing" && (
              <span>Processing now. The UI will keep polling until the download is ready.</span>
            )}
            {!error && job?.status === "completed" && (
              <span>Your result is ready. Download now before the short expiry window ends.</span>
            )}
            {!error && job?.status === "failed" && <span>{job.failureReason || "The job failed."}</span>}
            {!error && job?.status === "expired" && <span>This job expired. Upload again to restart it.</span>}
          </div>

          <div className="button-row">
            <button className="button-primary" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Starting..." : "Start conversion"}
            </button>
            <button className="button-secondary" type="button" onClick={clearFiles}>
              Clear files
            </button>
          </div>
        </form>
      </section>

      <div className="grid">
        <section className="card result-card">
          <div className="kicker">Step 2 / Process</div>
          <h3 style={{ marginTop: "0.35rem", marginBottom: "0.35rem" }}>Fast, trust-first workflow</h3>
          <ul className="trust-list">
            {tool.trustPoints.map((point) => (
              <li className="trust-item" key={point}>
                <span className="trust-dot" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="meta-strip">
            <span className="meta-pill">No login</span>
            <span className="meta-pill">Short-lived files</span>
            <span className="meta-pill">Server-side jobs</span>
          </div>
        </section>

        <section className="card result-card">
          <div className="kicker">Step 3 / Download</div>
          {job?.status === "completed" && job.outputFile ? (
            <>
              <h3 style={{ margin: "0.35rem 0" }}>{job.outputFile.fileName}</h3>
              <p className="muted" style={{ marginTop: 0 }}>
                {job.outputFile.mimeType} / {formatBytes(job.outputFile.size)}
              </p>
              <a className="button-primary" href={`/api/download/${job.id}`}>
                Download result
              </a>
              <p className="muted" style={{ margin: 0 }}>
                Available until {new Date(job.expiresAt).toLocaleTimeString()}.
              </p>
            </>
          ) : (
            <p className="muted" style={{ margin: 0 }}>
              The result panel stays focused so the primary action is always clear when processing finishes.
            </p>
          )}
        </section>

        <section className="card result-card">
          <div className="kicker">Feedback</div>
          <h3 style={{ margin: "0.35rem 0" }}>Spot a rough edge?</h3>
          <p className="muted" style={{ marginTop: 0 }}>
            Early feedback helps improve conversion quality and the UI faster than guesswork.
          </p>
          <div className="feedback-form">
            <select className="select" defaultValue="Conversion quality">
              <option>Conversion quality</option>
              <option>Upload issue</option>
              <option>Download problem</option>
              <option>UI confusion</option>
            </select>
            <textarea className="textarea" placeholder="Tell us what felt broken, confusing, or slow." />
            <button className="button-secondary" type="button" onClick={() => setFeedbackSent(true)}>
              Send feedback
            </button>
            {feedbackSent && (
              <span className="muted">Feedback saved locally in this starter build. Wire this into email or a DB later.</span>
            )}
          </div>
        </section>

        {!!relatedTools.length && (
          <section className="card result-card">
            <div className="kicker">Next best actions</div>
            <div className="recommendation-grid grid">
              {relatedTools.map((relatedTool) => (
                <Link key={relatedTool.slug} href={`/tool/${relatedTool.slug}`} className="button-secondary">
                  {relatedTool.shortLabel}
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
