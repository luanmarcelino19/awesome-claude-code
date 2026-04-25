import Link from 'next/link';
import { Search, BarChart3, Heart, Shield, Zap } from 'lucide-react';
export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b sticky top-0 bg-white/95 backdrop-blur z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-2"><BarChart3 className="h-6 w-6 text-blue-600" /><span className="font-bold text-xl">Estrategista CRM</span></div>
          <div className="flex gap-3">
            <Link href="/auth/signin" className="text-sm text-gray-600 hover:text-blue-600">Entrar</Link>
            <Link href="/auth/signin" className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700">Começar grátis</Link>
          </div>
        </div>
      </header>
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-20 pb-32">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-6"><Zap className="h-3 w-3" /> Dados oficiais da Receita Federal</div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Consulta de CNPJ<br /><span className="text-blue-600">100% Gratuito</span></h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">Consulte qualquer CNPJ brasileiro. Login com Gmail ou Microsoft.</p>
          <Link href="/auth/signin" className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-blue-700 shadow-lg"><Search className="h-5 w-5" /> Consultar CNPJ agora</Link>
        </div>
      </section>
      <footer className="border-t py-8 text-center text-sm text-gray-500"><p>Dados via BrasilAPI — Receita Federal do Brasil</p></footer>
    </div>
  );
}
