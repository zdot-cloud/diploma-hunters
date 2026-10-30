import { redirect } from 'next/navigation';

export default function CertificateVerificationRedirect({ params }: { params: { id: string } }) {
  redirect(`/verify-certificate/${params.id}`);
}
