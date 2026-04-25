import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
export async function GET(_req: NextRequest, { params }: { params: { cnpj: string } }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Não autorizado' }, { status: 401 });
  const cnpj = params.cnpj.replace(/\D/g, '');
  if (cnpj.length !== 14) return NextResponse.json({ error: 'CNPJ inválido' }, { status: 400 });
  try {
    const res = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`, { next: { revalidate: 3600 } });
    if (!res.ok) {
      if (res.status === 404) return NextResponse.json({ error: 'CNPJ não encontrado' }, { status: 404 });
      throw new Error(`BrasilAPI ${res.status}`);
    }
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ error: 'Erro ao consultar CNPJ' }, { status: 500 });
  }
}
