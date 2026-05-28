'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { id: 'mi-pagina', name: 'Mi página', icon: '🏠', href: '/mi-pagina' },
  { id: 'catalogo', name: 'Catálogo', icon: '📋', href: '/catalogo' },
  { id: 'agenda', name: 'Agenda', icon: '📅', href: '/agenda' },
  { id: 'mi-negocio', name: 'Mi negocio', icon: '🏢', href: '/admin' },
  { id: 'descuentos', name: 'Descuentos', icon: '🎫', href: '/descuentos' },
  { id: 'medios-cobro', name: 'Medios de cobro', icon: '💳', href: '/medios-cobro' },
  { id: 'mi-plan', name: 'Mi plan', icon: '📦', href: '/mi-plan' },
  { id: 'ajustes', name: 'Ajustes', icon: '⚙️', href: '/ajustes' },
  { id: 'centro-ayuda', name: 'Centro de ayuda', icon: '❓', href: '/centro-ayuda' },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const router = useRouter();
  
  console.log('Sidebar renderizado, isOpen:', isOpen);

  const handleLogout = () => {
    // TODO: Implementar logout
    console.log('Cerrando sesión...');
    router.push('/');
  };

  return (
    <>
      {/* Sidebar */}
      <div className={`fixed top-16 right-0 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-[9999] ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`} style={{ maxHeight: 'calc(100vh - 64px)' }}>
        <div className="flex flex-col h-full">
        
        {/* Close button */}
        <div className="flex justify-end p-4 border-b border-gray-200">
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Menu Items */}
        <nav className="p-4 flex-1 overflow-y-auto">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors group"
                  onClick={onClose}
                >
                  <span className="text-xl group-hover:scale-110 transition-transform">
                    {item.icon}
                  </span>
                  <span className="font-medium">{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout Section */}
        <div className="p-4 border-t border-gray-200 mt-auto">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors w-full group"
          >
            <span className="text-xl group-hover:scale-110 transition-transform">
              🚪
            </span>
            <span className="font-medium">Cerrar sesión</span>
          </button>
        </div>
        </div>
      </div>
    </>
  );
} 