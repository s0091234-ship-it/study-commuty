import { handlers } from '@/auth';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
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
