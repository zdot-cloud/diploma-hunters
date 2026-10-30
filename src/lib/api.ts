import { NextResponse } from 'next/server';
import { ZodError, type ZodSchema } from 'zod';

export class ApiError extends Error {
  constructor(public status: number, message: string, public details?: unknown) {
    super(message);
  }
}

type Handler<C> = (req: Request, ctx: C) => Promise<Response> | Response;

/**
 * Wrap a route handler with uniform error handling.
 * Responses: success → whatever the handler returns; failure → { error, details? }.
 */
export function withApi<C = { params: Record<string, string> }>(handler: Handler<C>): Handler<C> {
  return async (req, ctx) => {
    try {
      return await handler(req, ctx);
    } catch (err) {
      if (err instanceof ApiError) {
        return NextResponse.json({ error: err.message, details: err.details }, { status: err.status });
      }
      if (err instanceof ZodError) {
        return NextResponse.json(
          { error: err.issues[0]?.message ?? 'Invalid input', details: err.flatten().fieldErrors },
          { status: 422 },
        );
      }
      // Prisma unique constraint
      if (typeof err === 'object' && err && 'code' in err && (err as { code: string }).code === 'P2002') {
        return NextResponse.json({ error: 'A record with these details already exists.' }, { status: 409 });
      }
      if (typeof err === 'object' && err && 'code' in err && (err as { code: string }).code === 'P2025') {
        return NextResponse.json({ error: 'Record not found.' }, { status: 404 });
      }
      console.error('[API ERROR]', err);
      return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
    }
  };
}

/** Parse and validate JSON body with a zod schema. */
export async function parseJson<T>(req: Request, schema: ZodSchema<T>): Promise<T> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    throw new ApiError(400, 'Invalid JSON body.');
  }
  return schema.parse(body);
}

export function ok<T>(data: T, init?: number | ResponseInit) {
  return NextResponse.json(data, typeof init === 'number' ? { status: init } : init);
}

export function getClientIp(req: Request) {
  const fwd = req.headers.get('x-forwarded-for');
  return (fwd?.split(',')[0] ?? req.headers.get('x-real-ip') ?? 'local').trim();
}

/** Parse ?page=&pageSize= with sane bounds */
export function getPagination(url: URL, defaultSize = 20) {
  const page = Math.max(1, Number(url.searchParams.get('page')) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(url.searchParams.get('pageSize')) || defaultSize));
  return { page, pageSize, skip: (page - 1) * pageSize, take: pageSize };
}
