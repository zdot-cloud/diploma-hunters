import { INITIAL_BOOKS } from "@/data/pdfs";
import BookDetailClient from "./BookDetailClient";

export function generateStaticParams() {
  return INITIAL_BOOKS.map((book) => ({ slug: book.slug }));
}

export default function PdfDetailPage() {
  return <BookDetailClient />;
}
