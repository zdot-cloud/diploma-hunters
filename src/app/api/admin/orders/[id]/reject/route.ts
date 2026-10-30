import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { rejectOrder } from '@/lib/services/orders';
import { revalidatePath } from 'next/cache';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const admin = await requireAdmin('orders.manage');
    
    // Parse form data if available to get reason, else default
    let reason = 'Payment verification failed.';
    try {
      const formData = await req.formData();
      const submittedReason = formData.get('reason');
      if (submittedReason && typeof submittedReason === 'string') reason = submittedReason;
    } catch {
      // Ignored if not form data
    }

    await rejectOrder(params.id, admin.id, reason);
    
    revalidatePath('/admin/payments');

    const url = new URL('/admin/payments', req.url);
    return NextResponse.redirect(url, { status: 303 });
    
  } catch (error: any) {
    console.error('Reject order error:', error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
