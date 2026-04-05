import { getDownloadResult, getJob } from "@/lib/jobs";

type RouteProps = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteProps) {
  const { id } = await params;
  const job = getJob(id);

  if (!job || job.status === "expired") {
    return new Response("This file is no longer available.", { status: 410 });
  }

  const result = getDownloadResult(id);
  if (!result) {
    return new Response("File not ready.", { status: 404 });
  }

  return new Response(new Blob([result.bytes], { type: result.mimeType }), {
    headers: {
      "Content-Type": result.mimeType,
      "Content-Disposition": `attachment; filename="${result.fileName}"`,
      "Cache-Control": "no-store"
    }
  });
}
