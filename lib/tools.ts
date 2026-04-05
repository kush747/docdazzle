export type ToolSlug =
  | "pdf-to-word"
  | "word-to-pdf"
  | "merge-pdf"
  | "split-pdf"
  | "compress-pdf"
  | "image-to-pdf";

export type ToolDefinition = {
  slug: ToolSlug;
  icon: string;
  name: string;
  shortLabel: string;
  strapline: string;
  description: string;
  acceptedExtensions: string[];
  acceptsMultiple: boolean;
  recommendedOutput: string;
  seoDescription: string;
  trustPoints: string[];
  steps: string[];
  faq: Array<{ question: string; answer: string }>;
  related: ToolSlug[];
};

export const tools: ToolDefinition[] = [
  {
    slug: "pdf-to-word",
    icon: "PW",
    name: "PDF to Word",
    shortLabel: "PDF -> Word",
    strapline: "Turn PDFs into editable documents without signup friction.",
    description:
      "Upload a PDF and get a Word-friendly document back in a clean, guided flow built for quick edits, assignments, and office docs.",
    acceptedExtensions: [".pdf"],
    acceptsMultiple: false,
    recommendedOutput: ".doc",
    seoDescription:
      "Convert PDF to Word online with a fast, no-login workflow, clear privacy messaging, and smart follow-up suggestions.",
    trustPoints: [
      "Auto-delete window is short so uploaded files do not linger.",
      "No account creation, passwords, or inbox traps before download.",
      "The page flags likely scanned PDFs so users know when OCR may be needed."
    ],
    steps: [
      "Upload a single PDF file.",
      "We queue the document and prepare a Word-friendly output.",
      "Download the result or jump straight into another suggested tool."
    ],
    faq: [
      {
        question: "Will this work for scanned PDFs?",
        answer:
          "It can detect that a file looks scanned and warns the user before processing. OCR can be plugged into the processor later without redesigning the UI."
      },
      {
        question: "Do I need an account?",
        answer: "No. The flow is built for instant use with no signup wall."
      }
    ],
    related: ["word-to-pdf", "compress-pdf"]
  },
  {
    slug: "word-to-pdf",
    icon: "WP",
    name: "Word to PDF",
    shortLabel: "Word -> PDF",
    strapline: "Export polished PDFs for classwork, applications, and office sharing.",
    description:
      "Turn Word documents into compact PDFs with one upload, a readable status flow, and a clean download step.",
    acceptedExtensions: [".doc", ".docx"],
    acceptsMultiple: false,
    recommendedOutput: ".pdf",
    seoDescription:
      "Convert Word to PDF online with a smooth upload experience, safe file handling, and recommended next actions.",
    trustPoints: [
      "Simple three-step flow keeps the interface beginner-friendly.",
      "Output filenames are cleaned up before download.",
      "The result page suggests useful next tools like compressing the final PDF."
    ],
    steps: [
      "Upload your Word document.",
      "The backend renders a PDF-ready output job.",
      "Download the generated PDF or continue with a related tool."
    ],
    faq: [
      {
        question: "Can I upload DOCX files?",
        answer: "Yes, the interface accepts both DOC and DOCX as inputs."
      },
      {
        question: "What happens after download?",
        answer: "The app keeps the file available only briefly and then expires it automatically."
      }
    ],
    related: ["compress-pdf", "merge-pdf"]
  },
  {
    slug: "merge-pdf",
    icon: "MG",
    name: "Merge PDF",
    shortLabel: "Merge PDF",
    strapline: "Combine multiple PDFs into one neat output with zero account overhead.",
    description:
      "Drop in several PDFs, keep the flow simple, and get a single merged output ready to share or archive.",
    acceptedExtensions: [".pdf"],
    acceptsMultiple: true,
    recommendedOutput: ".pdf",
    seoDescription:
      "Merge PDF files online with a no-login flow, simple status updates, and safe temporary storage.",
    trustPoints: [
      "Multiple files are supported in one session.",
      "The page explains limits clearly before processing starts.",
      "Ideal follow-up suggestions appear once the merge finishes."
    ],
    steps: [
      "Upload at least two PDFs.",
      "The app queues a merge job and prepares the combined result.",
      "Download one output file or move into split/compress next."
    ],
    faq: [
      {
        question: "How many PDFs can I merge?",
        answer: "The UI is ready for multi-file uploads, and free-tier limits can be enforced later through the processor config."
      },
      {
        question: "Can I reorder files?",
        answer: "This starter version uses the upload order as the merge order."
      }
    ],
    related: ["split-pdf", "compress-pdf"]
  },
  {
    slug: "split-pdf",
    icon: "SP",
    name: "Split PDF",
    shortLabel: "Split PDF",
    strapline: "Break large PDFs into smaller files without clutter or signup.",
    description:
      "Upload a PDF and create a smaller focused document for easier sharing, archiving, or review.",
    acceptedExtensions: [".pdf"],
    acceptsMultiple: false,
    recommendedOutput: ".pdf",
    seoDescription:
      "Split PDF files online with a clean user flow, trust-first messaging, and quick downloads.",
    trustPoints: [
      "Built to feel simple for first-time users.",
      "Fast status feedback avoids dead-end waiting.",
      "Tool page includes easy FAQ blocks for SEO and support."
    ],
    steps: [
      "Upload a PDF.",
      "A split job runs server-side and prepares a smaller output.",
      "Download the result or continue with another PDF tool."
    ],
    faq: [
      {
        question: "Can I choose page ranges?",
        answer:
          "This starter version prepares a simplified split flow. Page-range selection can be added later through the same job contract."
      },
      {
        question: "Is the original file kept?",
        answer: "No, uploads are designed to expire quickly after processing."
      }
    ],
    related: ["merge-pdf", "compress-pdf"]
  },
  {
    slug: "compress-pdf",
    icon: "CP",
    name: "Compress PDF",
    shortLabel: "Compress PDF",
    strapline: "Shrink bulky PDFs before sending them to email, portals, or teammates.",
    description:
      "Drop in a PDF and get a lighter output with a clear, trust-first interface and helpful post-download guidance.",
    acceptedExtensions: [".pdf"],
    acceptsMultiple: false,
    recommendedOutput: ".pdf",
    seoDescription:
      "Compress PDF files online with no login, simple controls, and a fast result page built for repeat use.",
    trustPoints: [
      "Designed for mobile and desktop use.",
      "Great companion tool after Word to PDF or Merge PDF.",
      "Clear messaging keeps expectations realistic for file-quality tradeoffs."
    ],
    steps: [
      "Upload your PDF.",
      "The backend prepares an optimized output.",
      "Download the compressed file and continue if needed."
    ],
    faq: [
      {
        question: "Will quality change?",
        answer: "Compression can reduce size and may affect quality depending on the final provider used behind the processor."
      },
      {
        question: "Can I use this after another tool?",
        answer: "Yes, the app intentionally recommends that flow because it is a common user path."
      }
    ],
    related: ["word-to-pdf", "merge-pdf"]
  },
  {
    slug: "image-to-pdf",
    icon: "IP",
    name: "Image to PDF",
    shortLabel: "Image -> PDF",
    strapline: "Bundle photos and screenshots into a tidy PDF with a clear, fast flow.",
    description:
      "Turn one or more images into a PDF for assignments, forms, and quick document sharing.",
    acceptedExtensions: [".png", ".jpg", ".jpeg", ".webp"],
    acceptsMultiple: true,
    recommendedOutput: ".pdf",
    seoDescription:
      "Convert images to PDF online with a no-login flow, short-lived file storage, and useful related tools.",
    trustPoints: [
      "Handles multiple images in one job.",
      "Great for student submissions and simple office workflows.",
      "The upload screen stays clean and non-technical."
    ],
    steps: [
      "Upload one or more images.",
      "The server-side pipeline builds a PDF-ready output job.",
      "Download the final PDF or merge it with another document later."
    ],
    faq: [
      {
        question: "Can I upload phone photos?",
        answer: "Yes, JPG and PNG style image uploads are accepted."
      },
      {
        question: "Do images stay online?",
        answer: "No. The app is designed around quick expiry for privacy."
      }
    ],
    related: ["merge-pdf", "compress-pdf"]
  }
];

export const featuredTools = tools.slice(0, 6);

export function getToolBySlug(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}
