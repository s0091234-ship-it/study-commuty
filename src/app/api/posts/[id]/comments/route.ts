import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { authorId, content } = body;

    const comment = await prisma.comment.create({
      data: {
        postId: id,
        authorId,
        content,
      },
      include: {
        author: true,
      },
    });

    return NextResponse.json({
      id: comment.id,
      postId: comment.postId,
      authorId: comment.authorId,
      authorName: comment.author.name,
      authorRole: comment.author.role,
      content: comment.content,
      createdAt: comment.createdAt.toISOString().slice(0, 16).replace('T', ' '),
    });
  } catch (err: any) {
    console.error('Failed to create comment', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { searchParams } = new URL(request.url);
    const commentId = searchParams.get('commentId');

    if (!commentId) {
      return NextResponse.json({ error: 'Comment ID is required' }, { status: 400 });
    }

    await prisma.comment.delete({
      where: { id: commentId },
    });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Failed to delete comment', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
