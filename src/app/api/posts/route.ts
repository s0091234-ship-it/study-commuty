import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      include: {
        author: {
          select: {
            id: true,
            name: true,
            role: true,
            avatar: true,
            handicap: true,
          },
        },
        roundingMeta: true,
        comments: {
          include: {
            author: {
              select: {
                id: true,
                name: true,
                role: true,
                avatar: true,
              },
            },
          },
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
      orderBy: [
        { isPinned: 'desc' },
        { createdAt: 'desc' },
      ],
    });

    // Format to match frontend Post type
    const formatted = posts.map((p) => ({
      id: p.id,
      category: p.category,
      title: p.title,
      content: p.content,
      authorId: p.authorId,
      authorName: p.author.name,
      authorRole: p.author.role,
      isPinned: p.isPinned,
      viewCount: p.viewCount,
      likeCount: p.likeCount,
      createdAt: p.createdAt.toISOString().slice(0, 10),
      roundingMeta: p.roundingMeta
        ? {
            golfCourse: p.roundingMeta.golfCourse,
            date: p.roundingMeta.date,
            teeTime: p.roundingMeta.teeTime,
            targetHandicap: p.roundingMeta.targetHandicap,
            maxParticipants: p.roundingMeta.maxParticipants,
            currentParticipants: p.roundingMeta.currentParticipants,
            cost: p.roundingMeta.cost,
            status: p.roundingMeta.status as 'recruiting' | 'closed',
          }
        : undefined,
      comments: p.comments.map((c) => ({
        id: c.id,
        postId: c.postId,
        authorId: c.authorId,
        authorName: c.author.name,
        authorRole: c.author.role as 'user' | 'admin',
        content: c.content,
        createdAt: c.createdAt.toISOString().slice(0, 16).replace('T', ' '),
      })),
    }));

    return NextResponse.json(formatted);
  } catch (err: any) {
    console.error('Failed to fetch posts', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { category, title, content, authorId, roundingMeta } = body;

    const newPost = await prisma.post.create({
      data: {
        category,
        title,
        content,
        authorId,
        isPinned: false,
        viewCount: 1,
        likeCount: 0,
        roundingMeta:
          category === 'rounding' && roundingMeta
            ? {
                create: {
                  golfCourse: roundingMeta.golfCourse,
                  date: roundingMeta.date,
                  teeTime: roundingMeta.teeTime,
                  targetHandicap: roundingMeta.targetHandicap,
                  maxParticipants: Number(roundingMeta.maxParticipants) || 4,
                  currentParticipants: Number(roundingMeta.currentParticipants) || 1,
                  cost: roundingMeta.cost,
                  status: roundingMeta.status || 'recruiting',
                },
              }
            : undefined,
      },
      include: {
        author: true,
        roundingMeta: true,
        comments: true,
      },
    });

    return NextResponse.json(newPost);
  } catch (err: any) {
    console.error('Failed to create post', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
