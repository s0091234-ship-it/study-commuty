import { handlers } from '@/auth';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

function sanitizeEnvUrls(req: NextRequest) {
  for (const k of ['AUTH_URL', 'NEXTAUTH_URL']) {
    if (process.env[k]) {
      try {
        new URL(process.env[k]!);
      } catch {
        delete process.env[k];
      }
    }
  }
  if (!process.env.AUTH_URL && !process.env.NEXTAUTH_URL) {
    const host = req.headers.get('x-forwarded-host') || req.headers.get('host') || req.nextUrl.host;
    const proto = req.headers.get('x-forwarded-proto') || 'https';
    if (host) {
      process.env.AUTH_URL = `${proto}://${host}`;
      process.env.NEXTAUTH_URL = `${proto}://${host}`;
    }
  }
}

export async function GET(req: NextRequest) {
  try {
    sanitizeEnvUrls(req);
    return await handlers.GET(req);
  } catch (err: any) {
    console.error('NextAuth GET error:', err);
    return NextResponse.json(
      {
        error: 'NextAuth GET error',
        message: err?.message || String(err),
        stack: err?.stack,
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    sanitizeEnvUrls(req);
    return await handlers.POST(req);
  } catch (err: any) {
    console.error('NextAuth POST error:', err);
    return NextResponse.json(
      {
        error: 'NextAuth POST error',
        message: err?.message || String(err),
        stack: err?.stack,
      },
      { status: 500 }
    );
  }
}
