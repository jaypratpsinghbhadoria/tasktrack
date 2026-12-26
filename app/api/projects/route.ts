import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { projectSchema } from '@/lib/validation';
import { getPagination } from '@/lib/ticket-service';

export async function GET(req: NextRequest) {
  try {
    requireAuth(req);
    const { searchParams } = new URL(req.url);
    const { skip, take, page, limit } = getPagination(Number(searchParams.get('page') || 1), Number(searchParams.get('limit') || 10));
    const [items, total] = await Promise.all([
      prisma.project.findMany({ skip, take, orderBy: { createdAt: 'desc' }, include: { _count: { select: { tickets: true, members: true } } } }),
      prisma.project.count(),
    ]);
    return NextResponse.json({ items, page, limit, total });
  } catch (e: any) {
    const status = e.message === 'UNAUTHORIZED' ? 401 : 400;
    return NextResponse.json({ error: e.message }, { status });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = requireAuth(req);
    if (user.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    const body = projectSchema.parse(await req.json());
    const project = await prisma.project.create({
      data: {
        name: body.name,
        key: body.key,
        description: body.description,
        ownerId: user.id,
        members: { create: { userId: user.id, role: 'ADMIN' } },
      },
    });
    return NextResponse.json(project, { status: 201 });
  } catch (e: any) {
    const status = e.message === 'UNAUTHORIZED' ? 401 : 400;
    return NextResponse.json({ error: e.message }, { status });
  }
}
