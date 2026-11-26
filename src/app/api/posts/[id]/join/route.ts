import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const meta = await prisma.roundingMeta.findUnique({ where: { postId: id } });
    if (!meta) {
      return NextResponse.json({ error: 'Rounding metadata not found' }, { status: 404 });
    }

    if (meta.currentParticipants >= meta.maxParticipants) {
      return NextResponse.json({ error: '모집이 이미 마감되었습니다.' }, { status: 400 });
    }

    const newCurrent = meta.currentParticipants + 1;
    const newStatus = newCurrent >= meta.maxParticipants ? 'closed' : 'recruiting';

    const updated = await prisma.roundingMeta.update({
      where: { postId: id },
      data: {
        currentParticipants: newCurrent,
        status: newStatus,
      },
    });

    return NextResponse.json(updated);
  } catch (err: any) {
    console.error('Failed to join rounding', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
