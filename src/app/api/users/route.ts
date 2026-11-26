import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'asc' },
    });
    const formatted = users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role as 'user' | 'admin',
      avatar: u.avatar || '🏌️',
      handicap: u.handicap || 90,
      status: u.status as 'active' | 'suspended',
      createdAt: u.createdAt.toISOString().slice(0, 10),
    }));
    return NextResponse.json(formatted);
  } catch (err: any) {
    console.error('Failed to fetch users', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, email, name, handicap } = body;

    if (action === 'check-login') {
      const user = await prisma.user.findUnique({
        where: { email: email.toLowerCase() },
      });
      if (!user) {
        return NextResponse.json({ error: '존재하지 않는 회원입니다.' }, { status: 404 });
      }
      return NextResponse.json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        handicap: user.handicap,
        status: user.status,
        createdAt: user.createdAt.toISOString().slice(0, 10),
      });
    }

    if (action === 'signup') {
      const existing = await prisma.user.findUnique({
        where: { email: email.toLowerCase() },
      });
      if (existing) {
        return NextResponse.json({ error: '이미 등록된 이메일입니다.' }, { status: 400 });
      }
      const user = await prisma.user.create({
        data: {
          name,
          email: email.toLowerCase(),
          handicap: Number(handicap) || 90,
          role: 'user',
          status: 'active',
          avatar: '🏌️',
        },
      });
      return NextResponse.json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        handicap: user.handicap,
        status: user.status,
        createdAt: user.createdAt.toISOString().slice(0, 10),
      });
    }

    if (action === 'google-login') {
      const googleEmail = 'google.golfer@gmail.com';
      let user = await prisma.user.findUnique({
        where: { email: googleEmail },
      });
      if (!user) {
        user = await prisma.user.create({
          data: {
            name: '구글 골퍼',
            email: googleEmail,
            role: 'user',
            avatar: '🌐',
            handicap: 92,
            status: 'active',
          },
        });
      }
      return NextResponse.json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        handicap: user.handicap,
        status: user.status,
        createdAt: user.createdAt.toISOString().slice(0, 10),
      });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    console.error('Failed user action', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { userId, status, role } = body;

    const data: any = {};
    if (status !== undefined) data.status = status;
    if (role !== undefined) data.role = role;

    const updated = await prisma.user.update({
      where: { id: userId },
      data,
    });

    return NextResponse.json({
      id: updated.id,
      name: updated.name,
      email: updated.email,
      role: updated.role,
      avatar: updated.avatar,
      handicap: updated.handicap,
      status: updated.status,
      createdAt: updated.createdAt.toISOString().slice(0, 10),
    });
  } catch (err: any) {
    console.error('Failed to update user', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
