import { notFound } from 'next/navigation';
import { auth } from '@/lib/auth';
import { formatCnpj, formatCurrency } from '@/lib/utils';
import { Building2, MapPin, Users, Phone, Mail, TrendingUp, Calendar } from 'lucide-react';
import { FavoriteButton } from '@/components/FavoriteButton';
const SITUACAO: Record<number,string> = {1:'Nula',2:'Ativa',3:'Suspensa',4:'Inapta',8:'Baixada'};
function Row({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="flex flex-col sm:flex-row gap-1 py-3 border-b last:border-0">
      <dt className="text-sm text-gray-500 sm:w-48 flex-shrink-0">{label}</dt>
      <dd className="text-sm font-medium text-gray-900">{value || '—'}</dd>
    </div>
  );
}
async function fetchCnpj(cnpj: string) {
  const res = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`, { next: { revalidate: 3600 } });
  if (!res.ok) return null;
  return res.json();
}
export default async function EmpresaPage({ params }: { params: { cnpj: string } }) {
  const session = await auth();
  if (!session) notFound();
  const cnpj = params.cnpj.replace(/\D/g,'');
  const d = await fetchCnpj(cnpj);
  if (!d) notFound();
  const ativo = d.situacao_cadastral === 2;
  const end = [d.logradouro, d.numero, d.complemento].filter(Boolean).join(', ');
  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="bg-white rounded-xl border p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-900">{d.razao_social}</h1>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${ativo?'bg-green-100 text-green-700':'bg-red-100 text-red-700'}`}>{SITUACAO[d.situacao_cadastral] ?? d.situacao_cadastral}</span>
            </div>
            {d.nome_fantasia && <p className="text-gray-500 mb-3">{d.nome_fantasia}</p>}
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="font-mono bg-gray-100 px-2 py-1 rounded">{formatCnpj(cnpj)}</span>
              {d.porte && <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded">{d.porte}</span>}
            </div>
          </div>
          <FavoriteButton cnpj={cnpj} nome={d.razao_social} />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border p-6 shadow-sm">
          <h2 className="font-semibold mb-4 flex items-center gap-2"><Building2 className="h-4 w-4 text-blue-600" /> Dados Cadastrais</h2>
          <dl>
            <Row label="CNPJ" value={formatCnpj(cnpj)} />
            <Row label="Razão Social" value={d.razao_social} />
            <Row label="Nome Fantasia" value={d.nome_fantasia} />
            <Row label="Abertura" value={d.data_inicio_atividade} />
            <Row label="Capital Social" value={d.capital_social != null ? formatCurrency(d.capital_social) : null} />
            <Row label="Porte" value={d.porte} />
          </dl>
        </div>
        <div className="bg-white rounded-xl border p-6 shadow-sm">
          <h2 className="font-semibold mb-4 flex items-center gap-2"><MapPin className="h-4 w-4 text-blue-600" /> Localização</h2>
          <dl>
            <Row label="Endereço" value={end || null} />
            <Row label="Bairro" value={d.bairro} />
            <Row label="CEP" value={d.cep} />
            <Row label="Município" value={d.municipio} />
            <Row label="UF" value={d.uf} />
          </dl>
          {d.ddd_telefone_1 && <div className="flex items-center gap-2 py-2 mt-3"><Phone className="h-4 w-4 text-gray-400" /><span className="text-sm">{d.ddd_telefone_1}</span></div>}
          {d.email && <div className="flex items-center gap-2 py-2"><Mail className="h-4 w-4 text-gray-400" /><span className="text-sm text-blue-600 lowercase">{d.email}</span></div>}
        </div>
      </div>
      <div className="bg-white rounded-xl border p-6 shadow-sm">
        <h2 className="font-semibold mb-4 flex items-center gap-2"><TrendingUp className="h-4 w-4 text-blue-600" /> Atividade Econômica</h2>
        <p className="font-medium">{d.cnae_fiscal} — {d.cnae_fiscal_descricao}</p>
      </div>
      {d.qsa?.length > 0 && (
        <div className="bg-white rounded-xl border p-6 shadow-sm">
          <h2 className="font-semibold mb-4 flex items-center gap-2"><Users className="h-4 w-4 text-blue-600" /> Quadro Societário ({d.qsa.length})</h2>
          <div className="space-y-3">
            {d.qsa.map((s: any, i: number) => (
              <div key={i} className="flex items-center justify-between border-b last:border-0 pb-3 last:pb-0">
                <div>
                  <p className="font-medium">{s.nome_socio ?? s.nome_socio_pj}</p>
                  <p className="text-xs text-gray-500">Entrada: {s.data_entrada_sociedade ?? '—'}</p>
                </div>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">{s.qualificacao_socio?.descricao ?? s.qualificacao_socio}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
