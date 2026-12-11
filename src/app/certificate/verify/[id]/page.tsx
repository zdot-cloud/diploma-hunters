import { redirect } from 'next/navigation';

export default function LegacyCertificateVerifyRedirect({ params }: { params: { id: string } }) {
  redirect(`/verify-certificate/${params.id}`);
}
