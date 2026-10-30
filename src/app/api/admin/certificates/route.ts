import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    await requireAdmin('courses.manage');
    const certificates = await prisma.certificate.findMany({
      orderBy: { issuedAt: 'desc' },
      include: {
        user: { select: { id: true, name: true, email: true } },
        course: { select: { id: true, title: true, slug: true } },
      },
    });
    return NextResponse.json({ certificates });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Unauthorized' }, { status: err.status || 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin('courses.manage');
    const body = await req.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: 'Certificate ID and status are required.' }, { status: 400 });
    }

    const updated = await prisma.certificate.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ certificate: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error updating certificate' }, { status: err.status || 500 });
  }
}
