import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { category, title, content, roundingMeta } = body;

    // Update post
    await prisma.post.update({
      where: { id },
      data: {
        category,
        title,
        content,
      },
    });

    // Update or create roundingMeta if rounding category
    if (category === 'rounding' && roundingMeta) {
      await prisma.roundingMeta.upsert({
        where: { postId: id },
        create: {
          postId: id,
          golfCourse: roundingMeta.golfCourse,
          date: roundingMeta.date,
          teeTime: roundingMeta.teeTime,
          targetHandicap: roundingMeta.targetHandicap,
          maxParticipants: Number(roundingMeta.maxParticipants) || 4,
          currentParticipants: Number(roundingMeta.currentParticipants) || 1,
          cost: roundingMeta.cost,
          status: roundingMeta.status || 'recruiting',
        },
        update: {
          golfCourse: roundingMeta.golfCourse,
          date: roundingMeta.date,
          teeTime: roundingMeta.teeTime,
          targetHandicap: roundingMeta.targetHandicap,
          maxParticipants: Number(roundingMeta.maxParticipants) || 4,
          currentParticipants: Number(roundingMeta.currentParticipants) || 1,
          cost: roundingMeta.cost,
          status: roundingMeta.status || 'recruiting',
        },
      });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Failed to update post', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.post.delete({
      where: { id },
    });
    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Failed to delete post', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
