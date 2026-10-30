import { NextResponse } from 'next/server';
import { destroySession } from '@/lib/auth';

export async function POST(req: Request) {
  destroySession();
  const accept = req.headers.get('accept') || '';
  if (accept.includes('text/html') || !accept.includes('application/json')) {
    return NextResponse.redirect(new URL('/login', req.url), 303);
  }
  return NextResponse.json({ message: 'Logged out successfully' });
}

export async function GET(req: Request) {
  destroySession();
  return NextResponse.redirect(new URL('/login', req.url), 303);
}
