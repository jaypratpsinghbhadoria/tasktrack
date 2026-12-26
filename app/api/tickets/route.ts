import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { ticketSchema } from '@/lib/validation';
import { buildTicketWhere, getPagination } from '@/lib/ticket-service';

export async function GET(req: NextRequest) {
  try {
    requireAuth(req);
    const { searchParams } = new URL(req.url);
    const { skip, take, page, limit } = getPagination(Number(searchParams.get('page') || 1), Number(searchParams.get('limit') || 10));
    const where = buildTicketWhere({
      projectId: searchParams.get('projectId') || undefined,
      status: searchParams.get('status') || undefined,
      priority: searchParams.get('priority') || undefined,
      assigneeId: searchParams.get('assigneeId') || undefined,
    });
    const [items, total] = await Promise.all([
      prisma.ticket.findMany({ where, skip, take, orderBy: { createdAt: 'desc' }, include: { assignee: { select: { id: true, name: true } }, reporter: { select: { id: true, name: true } } } }),
      prisma.ticket.count({ where }),
    ]);
    return NextResponse.json({ items, page, limit, total });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'UNAUTHORIZED' ? 401 : 400 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = requireAuth(req);
    const body = ticketSchema.parse(await req.json());
    const ticket = await prisma.ticket.create({
      data: {
        projectId: body.projectId,
        title: body.title,
        description: body.description,
        priority: body.priority ?? 'MEDIUM',
        status: body.status ?? 'OPEN',
        reporterId: user.id,
        assigneeId: body.assigneeId ?? null,
        dueDate: body.dueDate ? new Date(body.dueDate) : null,
      },
    });
    return NextResponse.json(ticket, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'UNAUTHORIZED' ? 401 : 400 });
  }
}
