import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const updated = await prisma.post.update({
      where: { id },
      data: { likeCount: { increment: 1 } },
    });

    return NextResponse.json({ success: true, likeCount: updated.likeCount });
  } catch (err: any) {
    console.error('Failed to like post', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
