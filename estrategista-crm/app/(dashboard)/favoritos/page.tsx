import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import Link from 'next/link';
import { Heart, Search } from 'lucide-react';
import { formatCnpj } from '@/lib/utils';
export default async function FavoritosPage() {
  const session = await auth();
  const favs = await prisma.favorite.findMany({ where: { userId: session!.user.id }, orderBy: { createdAt: 'desc' } });
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2"><Heart className="h-6 w-6 text-red-500" /> Favoritos ({favs.length})</h1>
      {favs.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <Heart className="h-12 w-12 mx-auto mb-4 opacity-20" />
          <p>Nenhuma empresa favoritada.</p>
          <Link href="/buscar" className="mt-4 inline-flex items-center gap-2 text-blue-600 text-sm hover:underline"><Search className="h-4 w-4" /> Consultar CNPJ</Link>
        </div>
      )}
      <div className="space-y-3">
        {favs.map(f => (
          <Link key={f.id} href={`/empresa/${f.cnpj}`} className="block bg-white border rounded-xl p-4 hover:border-blue-300 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                {f.nome && <p className="font-medium text-gray-900 mb-1">{f.nome}</p>}
                <p className="font-mono text-sm text-gray-600">{formatCnpj(f.cnpj)}</p>
                <p className="text-xs text-gray-400 mt-1">Salvo em {new Date(f.createdAt).toLocaleDateString('pt-BR')}</p>
              </div>
              <Heart className="h-5 w-5 text-red-400 fill-red-400" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
