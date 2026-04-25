import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';
export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const favs = await prisma.favorite.findMany({ where: { userId: session.user.id }, orderBy: { createdAt: 'desc' } });
  return NextResponse.json(favs);
}
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const { cnpj, nome, nota } = await req.json();
  const fav = await prisma.favorite.upsert({
    where: { userId_cnpj: { userId: session.user.id, cnpj } },
    update: { nota, nome },
    create: { userId: session.user.id, cnpj, nome, nota },
  });
  return NextResponse.json(fav);
}
export async function DELETE(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const { cnpj } = await req.json();
  await prisma.favorite.deleteMany({ where: { userId: session.user.id, cnpj } });
  return NextResponse.json({ ok: true });
}
