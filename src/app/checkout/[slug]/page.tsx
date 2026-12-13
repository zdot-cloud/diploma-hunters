import { INITIAL_BOOKS } from "@/data/pdfs";
import CheckoutClient from "./CheckoutClient";

export function generateStaticParams() {
  return [
    { slug: "cart" },
    ...INITIAL_BOOKS.map((book) => ({ slug: book.slug })),
  ];
}

export default function CheckoutPage() {
  return <CheckoutClient />;
}
