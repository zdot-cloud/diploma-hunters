import { redirect } from 'next/navigation';

// Feature disabled for streamlined client demo (replaced fake PDF/thumbnail list)
export default function EbooksRedirectPage() {
  redirect('/courses');
}
