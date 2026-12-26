import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { commentSchema } from '@/lib/validation';

export async function GET(req: NextRequest) {
  try {
    requireAuth(req);
    const { searchParams } = new URL(req.url);
    const ticketId = searchParams.get('ticketId');
    if (!ticketId) return NextResponse.json({ error: 'ticketId required' }, { status: 400 });
    const comments = await prisma.comment.findMany({ where: { ticketId }, orderBy: { createdAt: 'asc' }, include: { author: { select: { id: true, name: true } } } });
    return NextResponse.json({ items: comments });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'UNAUTHORIZED' ? 401 : 400 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = requireAuth(req);
    const body = commentSchema.parse(await req.json());
    const comment = await prisma.comment.create({ data: { ticketId: body.ticketId, authorId: user.id, body: body.body } });
    return NextResponse.json(comment, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'UNAUTHORIZED' ? 401 : 400 });
  }
}
