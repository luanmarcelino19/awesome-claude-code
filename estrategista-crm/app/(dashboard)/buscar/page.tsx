'use client';
import { useState } from 'react';
import { Search, Loader2, Building2, MapPin, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { formatCnpj } from '@/lib/utils';
function cleanCnpj(s: string) { return s.replace(/\D/g,''); }
export default function BuscarPage() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);
  async function buscar() {
    const cnpj = cleanCnpj(input);
    if (cnpj.length !== 14) { setError('Digite um CNPJ válido com 14 dígitos.'); return; }
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await fetch(`/api/cnpj/${cnpj}`);
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? 'CNPJ não encontrado.'); return; }
      setResult(data);
    } catch { setError('Erro de conexão.'); }
    finally { setLoading(false); }
  }
  const situacao: Record<number,string> = {1:'Nula',2:'Ativa',3:'Suspensa',4:'Inapta',8:'Baixada'};
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Consultar CNPJ</h1>
      <div className="bg-white rounded-xl border p-6 mb-6 shadow-sm">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && buscar()} placeholder="00.000.000/0001-00" className="w-full pl-9 pr-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <button onClick={buscar} disabled={loading} className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Buscar
          </button>
        </div>
        {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
      </div>
      {result && (
        <Link href={`/empresa/${cleanCnpj(result.cnpj)}`} className="block bg-white border rounded-xl p-5 hover:border-blue-300 hover:shadow-md group">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h2 className="font-semibold text-gray-900">{result.razao_social}</h2>
                <span className={`text-xs px-2 py-0.5 rounded-full ${result.situacao_cadastral===2?'bg-green-100 text-green-700':'bg-red-100 text-red-700'}`}>{situacao[result.situacao_cadastral] ?? result.situacao_cadastral}</span>
              </div>
              {result.nome_fantasia && <p className="text-sm text-gray-500 mb-2">{result.nome_fantasia}</p>}
              <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                <span className="font-mono bg-gray-100 px-2 py-0.5 rounded">{formatCnpj(result.cnpj)}</span>
                {result.municipio && <span className="flex items-center gap-1"><MapPin className="h-3 w-3"/>{result.municipio}/{result.uf}</span>}
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-blue-500" />
          </div>
        </Link>
      )}
      {!result && !loading && (
        <div className="text-center py-20 text-gray-400">
          <Building2 className="h-16 w-16 mx-auto mb-4 opacity-20" />
          <p className="text-lg">Digite um CNPJ para consultar</p>
        </div>
      )}
    </div>
  );
}
