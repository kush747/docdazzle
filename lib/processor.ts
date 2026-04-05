import { Document, Packer, Paragraph, TextRun } from "docx";
import JSZip from "jszip";
import mammoth from "mammoth";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import pdfParse from "pdf-parse";
import sharp from "sharp";
import { setJobCompleted, setJobFailed, setJobProcessing, type JobFile, type JobResult } from "@/lib/jobs";
import { getToolBySlug, type ToolSlug } from "@/lib/tools";

const PAGE_MARGIN = 48;
const FONT_SIZE = 11;
const LINE_HEIGHT = 16;

function toUint8Array(bytes: ArrayBuffer) {
  return new Uint8Array(bytes);
}

function toBuffer(bytes: ArrayBuffer) {
  return Buffer.from(bytes);
}

function copyArrayBuffer(input: ArrayBuffer | SharedArrayBuffer) {
  const source = new Uint8Array(input);
  const copy = new Uint8Array(source.byteLength);
  copy.set(source);
  return copy.buffer;
}

function normalizeBaseName(fileName: string) {
  return fileName.replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/gi, "-").replace(/(^-|-$)/g, "").toLowerCase() || "document";
}

function ensureSupportedFile(file: JobFile | undefined, extensions: string[]) {
  if (!file) {
    throw new Error("Missing uploaded file.");
  }

  const fileName = file.name.toLowerCase();
  if (!extensions.some((extension) => fileName.endsWith(extension))) {
    throw new Error(`Unsupported file type. Expected: ${extensions.join(", ")}.`);
  }
}

function createResult(fileName: string, mimeType: string, bytes: Uint8Array | Buffer): JobResult {
  const outputBytes = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  return {
    fileName,
    mimeType,
    size: outputBytes.byteLength,
    bytes: copyArrayBuffer(outputBytes.buffer)
  };
}

function splitIntoParagraphs(input: string) {
  return input
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((part) => part.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

function wrapLine(text: string, maxChars: number) {
  const words = text.split(/\s+/).filter(Boolean);
  if (!words.length) {
    return [""];
  }

  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
    }

    if (word.length <= maxChars) {
      current = word;
      continue;
    }

    let remaining = word;
    while (remaining.length > maxChars) {
      lines.push(remaining.slice(0, maxChars));
      remaining = remaining.slice(maxChars);
    }
    current = remaining;
  }

  if (current) {
    lines.push(current);
  }

  return lines;
}

async function renderTextToPdf(title: string, body: string) {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const pageSize = { width: 595, height: 842 };
  const maxChars = 88;
  const paragraphs = splitIntoParagraphs(body);

  let page = pdfDoc.addPage([pageSize.width, pageSize.height]);
  let cursorY = pageSize.height - PAGE_MARGIN;

  const addPage = () => {
    page = pdfDoc.addPage([pageSize.width, pageSize.height]);
    cursorY = pageSize.height - PAGE_MARGIN;
  };

  page.drawText(title, {
    x: PAGE_MARGIN,
    y: cursorY,
    font: boldFont,
    size: 20,
    color: rgb(0.13, 0.11, 0.09)
  });
  cursorY -= 34;

  for (const paragraph of paragraphs) {
    const lines = wrapLine(paragraph, maxChars);
    for (const line of lines) {
      if (cursorY < PAGE_MARGIN) {
        addPage();
      }

      page.drawText(line, {
        x: PAGE_MARGIN,
        y: cursorY,
        font,
        size: FONT_SIZE,
        color: rgb(0.16, 0.14, 0.12)
      });
      cursorY -= LINE_HEIGHT;
    }

    cursorY -= 8;
  }

  return pdfDoc.save({ useObjectStreams: true });
}

async function convertPdfToWord(file: JobFile) {
  ensureSupportedFile(file, [".pdf"]);
  const parsed = await pdfParse(toBuffer(file.bytes));
  const bodyText = parsed.text.replace(/\f/g, "\n\n").trim();

  if (!bodyText) {
    throw new Error("This PDF did not contain extractable text. OCR is needed for scanned PDFs.");
  }

  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            children: [new TextRun({ text: "Converted from PDF", bold: true, size: 30 })]
          }),
          ...splitIntoParagraphs(bodyText).map(
            (paragraph) =>
              new Paragraph({
                children: [new TextRun({ text: paragraph, size: 24 })],
                spacing: { after: 220 }
              })
          )
        ]
      }
    ]
  });

  const bytes = await Packer.toBuffer(doc);
  return createResult(
    `${normalizeBaseName(file.name)}.docx`,
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    bytes
  );
}

async function convertWordToPdf(file: JobFile) {
  ensureSupportedFile(file, [".docx"]);
  const extraction = await mammoth.extractRawText({ buffer: toBuffer(file.bytes) });
  const text = extraction.value.trim();

  if (!text) {
    throw new Error("No readable text was found in the uploaded DOCX file.");
  }

  const pdfBytes = await renderTextToPdf("Converted from Word", text);
  return createResult(`${normalizeBaseName(file.name)}.pdf`, "application/pdf", pdfBytes);
}

async function mergePdfFiles(files: JobFile[]) {
  if (files.length < 2) {
    throw new Error("Please upload at least two PDF files to merge.");
  }

  const merged = await PDFDocument.create();

  for (const file of files) {
    ensureSupportedFile(file, [".pdf"]);
    const source = await PDFDocument.load(file.bytes);
    const pages = await merged.copyPages(source, source.getPageIndices());
    for (const page of pages) {
      merged.addPage(page);
    }
  }

  const bytes = await merged.save({ useObjectStreams: true });
  return createResult(`${normalizeBaseName(files[0].name)}-merged.pdf`, "application/pdf", bytes);
}

async function splitPdf(file: JobFile) {
  ensureSupportedFile(file, [".pdf"]);
  const source = await PDFDocument.load(file.bytes);
  const zip = new JSZip();
  const baseName = normalizeBaseName(file.name);

  for (const [index, pageIndex] of source.getPageIndices().entries()) {
    const output = await PDFDocument.create();
    const [page] = await output.copyPages(source, [pageIndex]);
    output.addPage(page);
    const bytes = await output.save({ useObjectStreams: true });
    zip.file(`${baseName}-page-${index + 1}.pdf`, bytes);
  }

  const zipBytes = await zip.generateAsync({ type: "uint8array", compression: "DEFLATE", compressionOptions: { level: 9 } });
  return createResult(`${baseName}-split.zip`, "application/zip", zipBytes);
}

async function compressPdf(file: JobFile) {
  ensureSupportedFile(file, [".pdf"]);
  const source = await PDFDocument.load(file.bytes);
  const compressed = await PDFDocument.create();
  const pages = await compressed.copyPages(source, source.getPageIndices());

  for (const page of pages) {
    compressed.addPage(page);
  }

  compressed.setTitle("");
  compressed.setAuthor("");
  compressed.setSubject("");
  compressed.setKeywords([]);
  compressed.setProducer("DocDazzle");
  compressed.setCreator("DocDazzle");

  const bytes = await compressed.save({
    useObjectStreams: true,
    updateFieldAppearances: false,
    addDefaultPage: false
  });

  return createResult(`${normalizeBaseName(file.name)}-compressed.pdf`, "application/pdf", bytes);
}

async function imageToPdf(files: JobFile[]) {
  if (!files.length) {
    throw new Error("Please upload at least one image.");
  }

  const pdfDoc = await PDFDocument.create();

  for (const file of files) {
    const lowerName = file.name.toLowerCase();
    const isJpeg = lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg");
    const isPng = lowerName.endsWith(".png");
    const isWebp = lowerName.endsWith(".webp");

    if (!isJpeg && !isPng && !isWebp) {
      throw new Error("Only PNG, JPG, JPEG, and WEBP images are supported.");
    }

    let imageBytes = toBuffer(file.bytes);
    let format: "jpeg" | "png" = isJpeg ? "jpeg" : "png";

    if (isWebp) {
      imageBytes = Buffer.from(await sharp(imageBytes).png().toBuffer());
      format = "png";
    }

    const metadata = await sharp(imageBytes).metadata();
    const width = metadata.width ?? 1200;
    const height = metadata.height ?? 1600;
    const page = pdfDoc.addPage([width, height]);
    const embedded =
      format === "jpeg" ? await pdfDoc.embedJpg(imageBytes) : await pdfDoc.embedPng(imageBytes);

    page.drawImage(embedded, {
      x: 0,
      y: 0,
      width,
      height
    });
  }

  const bytes = await pdfDoc.save({ useObjectStreams: true });
  return createResult(`${normalizeBaseName(files[0].name)}-bundle.pdf`, "application/pdf", bytes);
}

async function processByTool(tool: ToolSlug, inputFiles: JobFile[]) {
  const primary = inputFiles[0];

  switch (tool) {
    case "pdf-to-word":
      return convertPdfToWord(primary);
    case "word-to-pdf":
      return convertWordToPdf(primary);
    case "merge-pdf":
      return mergePdfFiles(inputFiles);
    case "split-pdf":
      return splitPdf(primary);
    case "compress-pdf":
      return compressPdf(primary);
    case "image-to-pdf":
      return imageToPdf(inputFiles);
    default:
      throw new Error("Unsupported tool type.");
  }
}

export async function processJob(id: string, tool: ToolSlug, inputFiles: JobFile[]) {
  try {
    setJobProcessing(id);
    const toolInfo = getToolBySlug(tool);

    if (!toolInfo) {
      throw new Error("Unknown tool requested.");
    }

    const result = await processByTool(tool, inputFiles);
    setJobCompleted(id, result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Processing failed.";
    setJobFailed(id, message);
  }
}
