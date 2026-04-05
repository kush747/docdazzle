import { ToolSlug } from "@/lib/tools";

export type JobStatus = "queued" | "processing" | "completed" | "failed" | "expired";

export type JobFile = {
  name: string;
  type: string;
  size: number;
  bytes: ArrayBuffer;
};

export type JobResult = {
  fileName: string;
  mimeType: string;
  size: number;
  bytes: ArrayBuffer;
};

export type JobRecord = {
  id: string;
  tool: ToolSlug;
  status: JobStatus;
  createdAt: string;
  expiresAt: string;
  inputFiles: JobFile[];
  outputFile?: Omit<JobResult, "bytes">;
  downloadToken?: string;
  failureReason?: string;
  recommendationSlugs: ToolSlug[];
};

type StoredJobRecord = JobRecord & {
  byteResult?: JobResult;
};

const EXPIRY_MS = 1000 * 60 * 15;
const jobs = new Map<string, StoredJobRecord>();

export function createJob(tool: ToolSlug, inputFiles: JobFile[], recommendationSlugs: ToolSlug[]) {
  const now = new Date();
  const job: StoredJobRecord = {
    id: crypto.randomUUID(),
    tool,
    status: "queued",
    createdAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + EXPIRY_MS).toISOString(),
    inputFiles,
    recommendationSlugs
  };

  jobs.set(job.id, job);
  return job;
}

export function getJob(id: string) {
  const job = jobs.get(id);
  if (!job) {
    return undefined;
  }

  if (Date.now() > Date.parse(job.expiresAt) && job.status !== "expired") {
    job.status = "expired";
    job.byteResult = undefined;
    job.outputFile = undefined;
  }

  return job;
}

export function setJobProcessing(id: string) {
  const job = jobs.get(id);
  if (!job) {
    return;
  }

  job.status = "processing";
}

export function setJobCompleted(id: string, result: JobResult) {
  const job = jobs.get(id);
  if (!job) {
    return;
  }

  job.status = "completed";
  job.downloadToken = `dl_${crypto.randomUUID()}`;
  job.byteResult = result;
  job.outputFile = {
    fileName: result.fileName,
    mimeType: result.mimeType,
    size: result.size
  };
}

export function setJobFailed(id: string, failureReason: string) {
  const job = jobs.get(id);
  if (!job) {
    return;
  }

  job.status = "failed";
  job.failureReason = failureReason;
}

export function getDownloadResult(id: string) {
  const job = getJob(id);
  if (!job || job.status !== "completed" || !job.byteResult) {
    return undefined;
  }

  return job.byteResult;
}

export function serializeJob(job: JobRecord | StoredJobRecord) {
  const { byteResult, ...safeJob } = job as StoredJobRecord;
  return safeJob;
}
