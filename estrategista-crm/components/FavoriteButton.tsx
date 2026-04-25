'use client';
import { useState, useEffect } from 'react';
import { Heart, Loader2 } from 'lucide-react';
export function FavoriteButton({ cnpj, nome }: { cnpj: string; nome?: string }) {
  const [isFav, setIsFav] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/api/favoritos').then(r => r.json())
      .then((favs: {cnpj:string}[]) => { setIsFav(favs.some(f => f.cnpj === cnpj)); setLoading(false); })
      .catch(() => setLoading(false));
  }, [cnpj]);
  async function toggle() {
    setLoading(true);
    const method = isFav ? 'DELETE' : 'POST';
    const body = isFav ? JSON.stringify({cnpj}) : JSON.stringify({cnpj, nome});
    await fetch('/api/favoritos', { method, body, headers: {'Content-Type':'application/json'} });
    setIsFav(!isFav);
    setLoading(false);
  }
  return (
    <button onClick={toggle} disabled={loading} className="flex items-center gap-2 px-3 py-2 border rounded-lg text-sm hover:border-red-300 hover:bg-red-50 disabled:opacity-50">
      {loading ? <Loader2 className="h-4 w-4 animate-spin text-gray-400" /> : <Heart className={`h-4 w-4 ${isFav?'fill-red-500 text-red-500':'text-gray-400'}`} />}
      <span className="hidden sm:block text-gray-600">{isFav ? 'Favoritado' : 'Favoritar'}</span>
    </button>
  );
}
