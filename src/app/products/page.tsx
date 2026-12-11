import { redirect } from 'next/navigation';

// Feature disabled for streamlined client demo
export default function ProductsRedirectPage() {
  redirect('/courses');
}
