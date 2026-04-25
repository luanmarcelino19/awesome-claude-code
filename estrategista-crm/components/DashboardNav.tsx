'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, Search, Heart, LogOut } from 'lucide-react';
import { signOut } from 'next-auth/react';
type User = { name?: string | null; email?: string | null; image?: string | null };
const NAV = [
  { href: '/buscar', label: 'Consultar CNPJ', icon: Search },
  { href: '/favoritos', label: 'Favoritos', icon: Heart },
];
export function DashboardNav({ user }: { user: User }) {
  const path = usePathname();
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex items-center justify-between h-14 px-4">
        <div className="flex items-center gap-6">
          <Link href="/buscar" className="flex items-center gap-2"><BarChart3 className="h-5 w-5 text-blue-600" /><span className="font-bold hidden sm:block">Estrategista CRM</span></Link>
          <nav className="flex items-center gap-1">
            {NAV.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm ${path.startsWith(href) ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-100'}`}>
                <Icon className="h-4 w-4" /><span className="hidden sm:block">{label}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600 hidden md:block">{user.name}</span>
          <button onClick={() => signOut({ callbackUrl: '/' })} title="Sair" className="p-1.5 rounded-lg text-gray-500 hover:text-red-500 hover:bg-gray-100"><LogOut className="h-4 w-4" /></button>
        </div>
      </div>
    </header>
  );
}
