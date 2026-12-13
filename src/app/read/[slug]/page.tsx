import { INITIAL_BOOKS } from "@/data/pdfs";
import ReadBookClient from "./ReadBookClient";

export function generateStaticParams() {
  return INITIAL_BOOKS.map((book) => ({ slug: book.slug }));
}

export default function ReadPdfPage() {
  return <ReadBookClient />;
}
