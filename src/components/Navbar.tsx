'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const isActive = (path: string) => {
    return pathname === path ? 'bg-blue-700' : '';
  };

  const handleLogout = () => {
    logout();
    // TODO: Redirigir al home después del logout
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image 
              src="/Logo.png" 
              alt="Turnero Logo" 
              width={140} 
              height={140}
              className="w-28 h-28"
            />
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link 
              href="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors ${isActive('/')}`}
            >
              Inicio
            </Link>
            <Link 
              href="/servicios" 
              className={`px-3 py-2 rounded-md text-sm font-medium hover:bg-red-600 transition-colors ${isActive('/servicios')}`}
            >
              Servicios
            </Link>
            <Link 
              href="/turnos" 
              className={`px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors ${isActive('/turnos')}`}
            >
              Turnos
            </Link>
            {user && (
              <Link 
                href="/admin" 
                className={`px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors ${isActive('/admin')}`}
              >
                Admin
              </Link>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-sm text-blue-100">
                  Hola, {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium border border-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                            <Link 
              href="/login" 
              className="px-4 py-2 text-sm font-medium text-blue-600 bg-white rounded-md hover:bg-gray-100 transition-colors"
            >
              Iniciar Sesión
            </Link>
                <Link 
                  href="/registro" 
                  className="px-4 py-2 text-sm font-medium border border-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
} 