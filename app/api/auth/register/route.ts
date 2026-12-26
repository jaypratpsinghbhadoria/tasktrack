import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
import { prisma } from '@/lib/db';
import { hashPassword, signToken } from '@/lib/auth';
import { registerSchema } from '@/lib/validation';

export async function POST(req: NextRequest) {
  try {
    const body = registerSchema.parse(await req.json());
    const existing = await prisma.user.findUnique({ where: { email: body.email } });
    if (existing) return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
    const user = await prisma.user.create({
      data: { name: body.name, email: body.email, passwordHash: await hashPassword(body.password) },
      select: { id: true, name: true, email: true, role: true },
    });
    const token = signToken({ id: user.id, email: user.email, role: user.role });
    return NextResponse.json({ user, token }, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? 'Invalid request' }, { status: 400 });
  }
}
