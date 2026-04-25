import { signIn } from '@/lib/auth';
import { BarChart3 } from 'lucide-react';
import Link from 'next/link';
export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 justify-center"><BarChart3 className="h-8 w-8 text-blue-600" /><span className="text-xl font-bold">Estrategista CRM</span></Link>
          <h1 className="text-2xl font-bold mt-4 mb-2">Acesse sua conta</h1>
          <p className="text-gray-500 text-sm">Consulta de CNPJ gratuita para sempre</p>
        </div>
        <div className="space-y-3">
          <form action={async () => { 'use server'; await signIn('google', { redirectTo: '/buscar' }); }}>
            <button type="submit" className="w-full border rounded-lg px-4 py-3 text-sm font-medium hover:bg-gray-50">Continuar com Google</button>
          </form>
          <form action={async () => { 'use server'; await signIn('microsoft-entra-id', { redirectTo: '/buscar' }); }}>
            <button type="submit" className="w-full border rounded-lg px-4 py-3 text-sm font-medium hover:bg-gray-50">Continuar com Microsoft</button>
          </form>
        </div>
      </div>
    </div>
  );
}
