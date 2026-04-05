import { NextResponse } from "next/server";
import { createJob, serializeJob } from "@/lib/jobs";
import { processJob } from "@/lib/processor";
import { getToolBySlug, type ToolSlug } from "@/lib/tools";

export async function POST(request: Request) {
  const formData = await request.formData();
  const toolValue = formData.get("tool");

  if (typeof toolValue !== "string") {
    return NextResponse.json({ error: "Tool is required." }, { status: 400 });
  }

  const tool = getToolBySlug(toolValue);
  if (!tool) {
    return NextResponse.json({ error: "Unknown tool." }, { status: 400 });
  }

  const uploadedFiles = formData.getAll("files").filter((entry): entry is File => entry instanceof File);
  const files = await Promise.all(
    uploadedFiles.map(async (file) => ({
      name: file.name,
      type: file.type || "application/octet-stream",
      size: file.size,
      bytes: await file.arrayBuffer()
    }))
  );

  if (!files.length) {
    return NextResponse.json({ error: "At least one file is required." }, { status: 400 });
  }

  if (!tool.acceptsMultiple && files.length > 1) {
    return NextResponse.json({ error: "This tool accepts only one file." }, { status: 400 });
  }

  const job = createJob(tool.slug as ToolSlug, files, tool.related);
  void processJob(job.id, tool.slug, files);
  return NextResponse.json(serializeJob(job), { status: 201 });
}
