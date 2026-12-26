import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { ticketSchema } from '@/lib/validation';

type Ctx = { params: { id: string } };

export async function GET(req: NextRequest, { params }: Ctx) {
  try {
    requireAuth(req);
    const ticket = await prisma.ticket.findUnique({
      where: { id: params.id },
      include: { comments: { orderBy: { createdAt: 'asc' }, include: { author: { select: { id: true, name: true } } } }, assignee: { select: { id: true, name: true } }, reporter: { select: { id: true, name: true } } },
    });
    if (!ticket) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(ticket);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'UNAUTHORIZED' ? 401 : 400 });
  }
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
  try {
    requireAuth(req);
    const body = ticketSchema.partial().parse(await req.json());
    const ticket = await prisma.ticket.update({
      where: { id: params.id },
      data: { ...body, dueDate: body.dueDate ? new Date(body.dueDate) : body.dueDate === null ? null : undefined },
    });
    return NextResponse.json(ticket);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'UNAUTHORIZED' ? 401 : 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  try {
    requireAuth(req);
    await prisma.ticket.delete({ where: { id: params.id } });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'UNAUTHORIZED' ? 401 : 400 });
  }
}
