'use client';

import { useState } from 'react';
import Layout from '@/components/Layout';
import Sidebar from '@/components/Sidebar';

export default function AgendaPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <h1 className="text-2xl font-bold text-gray-900">Mi Agenda</h1>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Calendario de Turnos</h2>
            <p className="text-gray-600 mb-6">
              Aquí podrás ver y gestionar todos tus turnos y horarios de trabajo.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-2">Turnos Confirmados</h3>
                <p className="text-blue-700">María González - Corte de cabello - 10:00</p>
                <p className="text-blue-700">Ana López - Coloración - 11:00</p>
              </div>
              
              <div className="bg-yellow-50 p-4 rounded-lg">
                <h3 className="font-medium text-yellow-900 mb-2">Turnos Pendientes</h3>
                <p className="text-yellow-700">Juan Pérez - Barba - 14:30</p>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Horarios de Trabajo</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                <div>Lunes: 09:00 - 18:00</div>
                <div>Martes: 09:00 - 18:00</div>
                <div>Miércoles: 09:00 - 18:00</div>
                <div>Jueves: 09:00 - 18:00</div>
                <div>Viernes: 09:00 - 18:00</div>
                <div>Sábado: 09:00 - 14:00</div>
                <div>Domingo: Cerrado</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </Layout>
  );
}

