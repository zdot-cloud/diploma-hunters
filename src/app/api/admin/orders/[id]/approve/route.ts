import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { approveOrder } from '@/lib/services/orders';
import { revalidatePath } from 'next/cache';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const admin = await requireAdmin('orders.manage');
    
    await approveOrder(params.id, admin.id);
    
    // Refresh admin page and course page
    revalidatePath('/admin/payments');
    revalidatePath('/dashboard');

    // For form actions, returning a redirect is sometimes better, but here we can just return JSON 
    // and the client handles it, or if it's a native form action without JS, we can redirect.
    // The simple form in our admin page will navigate here. It's better to redirect back.
    const url = new URL('/admin/payments', req.url);
    return NextResponse.redirect(url, { status: 303 });
    
  } catch (error: any) {
    console.error('Approve order error:', error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
