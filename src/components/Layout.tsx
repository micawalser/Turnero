'use client';

import Navbar from './Navbar';
import { usePathname } from 'next/navigation';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const pathname = usePathname();
  
  // Paginas que tienen su propia navegacion y no necesitan el Navbar
  const pagesWithOwnNav = [
    '/',
    '/admin',
    '/mi-pagina',
    '/configurar-servicio',
    '/configurar-horarios',
    '/horarios',
    '/pagos',
    '/pagina-creada',
    '/profesionales',
    '/emprendimiento',
    '/telefono',
    '/ubicacion',
    '/tipo-negocio',
    '/bienvenida'
  ];
  
  const shouldShowNavbar = !pagesWithOwnNav.some(page => pathname?.startsWith(page));

  return (
    <div className="min-h-screen bg-background">
      {shouldShowNavbar && <Navbar />}
      <main className={shouldShowNavbar ? "max-w-7xl mx-auto px-4 py-8" : ""}>
        {children}
      </main>
    </div>
  );
}
