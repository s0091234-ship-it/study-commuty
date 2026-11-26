import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    const updated = await prisma.post.update({
      where: { id },
      data: { isPinned: !post.isPinned },
    });

    return NextResponse.json({ success: true, isPinned: updated.isPinned });
  } catch (err: any) {
    console.error('Failed to toggle pin', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
