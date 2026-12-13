import { BookProduct } from "@/types/store";

function escapePdfText(str: string): string {
  return str
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function buildMinimalValidPdfBlob(book: BookProduct): Blob {
  const lines = [
    `Diploma Hunters (@Diplomahunters) - Official PDF`,
    `Title: ${escapePdfText(book.shortTitle)}`,
    `Subject Code: ${escapePdfText(book.subjectCode)} | Pages: ${book.totalPages}`,
    `------------------------------------------------------`,
    `Upload your full PDF file in the panel to replace this sample.`,
  ];

  const streamContent =
    "BT\n/F1 14 Tf\n50 760 Td\n22 TL\n" +
    lines
      .map((l, idx) => (idx === 0 ? `(${l}) Tj` : `T* (${l}) Tj`))
      .join("\n") +
    "\nET";

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

export async function downloadBookPdfForAdmin(book: BookProduct): Promise<void> {
  const filename = book.pdfFileName || `${book.slug}.pdf`;

  try {
    const res = await fetch(`/api/files/pdf/${book.id}?download=1`);
    if (res.ok) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      return;
    }
  } catch {
    // Fall back to sample PDF below
  }

  const blob = buildMinimalValidPdfBlob(book);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
