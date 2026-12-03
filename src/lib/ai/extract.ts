import "server-only";

export const ALLOWED_DOC_TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "text/plain": "txt",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};
export const MAX_DOC_BYTES = 4 * 1024 * 1024; // keep under Vercel's 4.5 MB request limit

export function docKind(file: File): "pdf" | "txt" | "docx" | null {
  const byType = ALLOWED_DOC_TYPES[file.type];
  if (byType) return byType as "pdf" | "txt" | "docx";
  const ext = file.name.toLowerCase().split(".").pop();
  return ext === "pdf" || ext === "txt" || ext === "docx" ? ext : null;
}

/** Extract plain text from an uploaded PDF, DOCX or TXT file. */
export async function extractText(buffer: Buffer, kind: "pdf" | "txt" | "docx"): Promise<string> {
  if (kind === "txt") return buffer.toString("utf8");
  if (kind === "docx") {
    const mammoth = await import("mammoth");
    const { value } = await mammoth.extractRawText({ buffer });
    return value;
  }
  const { extractText: pdfText, getDocumentProxy } = await import("unpdf");
  const pdf = await getDocumentProxy(new Uint8Array(buffer));
  const { text } = await pdfText(pdf, { mergePages: true });
  return Array.isArray(text) ? text.join("\n\n") : text;
}
