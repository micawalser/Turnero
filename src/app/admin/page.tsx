'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Sidebar from '@/components/Sidebar';
import AdminNavbar from '@/components/AdminNavbar';

interface Service {
  id: string;
  name: string;
  description: string;
  image: string | null;
  duration: number;
  isGroupService: boolean;
  maxParticipants: number;
  price: number;
  requiresDeposit: boolean;
  depositAmount: number;
  depositType: 'fixed' | 'percentage';
  status: 'active' | 'archived';
  createdAt: string;
  totalBookings: number;
  totalRevenue: number;
}

export default function AdminPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'archived'>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  // Mock data - en producción vendría del backend
  const [services, setServices] = useState<Service[]>([
    {
      id: '1',
      name: 'Masaje relajante',
      description: 'Masaje terapéutico para aliviar el estrés y la tensión muscular',
      image: null,
      duration: 60,
      isGroupService: false,
      maxParticipants: 1,
      price: 8000,
      requiresDeposit: true,
      depositAmount: 2000,
      depositType: 'fixed',
      status: 'active',
      createdAt: '2024-01-15',
      totalBookings: 24,
      totalRevenue: 192000
    },
    {
      id: '2',
      name: 'Clase de yoga grupal',
      description: 'Clase de yoga para todos los niveles en grupo',
      image: null,
      duration: 90,
      isGroupService: true,
      maxParticipants: 15,
      price: 3000,
      requiresDeposit: false,
      depositAmount: 0,
      depositType: 'fixed',
      status: 'active',
      createdAt: '2024-01-10',
      totalBookings: 156,
      totalRevenue: 468000
    },
    {
      id: '3',
      name: 'Consulta nutricional',
      description: 'Asesoramiento personalizado en nutrición y alimentación',
      image: null,
      duration: 45,
      isGroupService: false,
      maxParticipants: 1,
      price: 5000,
      requiresDeposit: true,
      depositAmount: 20,
      depositType: 'percentage',
      status: 'archived',
      createdAt: '2023-12-20',
      totalBookings: 8,
      totalRevenue: 40000
    }
  ]);

  const handleArchiveService = (serviceId: string) => {
    setServices(prev => prev.map(service => 
      service.id === serviceId 
        ? { ...service, status: 'archived' as const }
        : service
    ));
  };

  const handleActivateService = (serviceId: string) => {
    setServices(prev => prev.map(service => 
      service.id === serviceId 
        ? { ...service, status: 'active' as const }
        : service
    ));
  };

  const handleDeleteService = (serviceId: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar este servicio? Esta acción no se puede deshacer.')) {
      setServices(prev => prev.filter(service => service.id !== serviceId));
    }
  };

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || service.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeServices = services.filter(s => s.status === 'active').length;
  const archivedServices = services.filter(s => s.status === 'archived').length;
  const totalRevenue = services.reduce((sum, service) => sum + service.totalRevenue, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Admin Navbar */}
      <AdminNavbar onMenuClick={() => {
        console.log('Menú hamburguesa clickeado, abriendo sidebar...');
        setSidebarOpen(true);
      }} />

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Content */}
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
              Panel de administración <span className="inline-block">⚙️</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Gestiona tus servicios y visualiza el rendimiento de tu negocio
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Servicios activos</p>
                  <p className="text-2xl font-bold text-blue-600">{activeServices}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">✨</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Servicios archivados</p>
                  <p className="text-2xl font-bold text-gray-600">{archivedServices}</p>
                </div>
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📁</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total reservas</p>
                  <p className="text-2xl font-bold text-green-600">
                    {services.reduce((sum, service) => sum + service.totalBookings, 0)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📅</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Ingresos totales</p>
                  <p className="text-2xl font-bold text-purple-600">
                    ${totalRevenue.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💰</span>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Buscar servicios..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Status Filter */}
                <div className="flex space-x-2">
                  <button
                    onClick={() => setStatusFilter('all')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      statusFilter === 'all'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Todos
                  </button>
                  <button
                    onClick={() => setStatusFilter('active')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      statusFilter === 'active'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Activos
                  </button>
                  <button
                    onClick={() => setStatusFilter('archived')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      statusFilter === 'archived'
                        ? 'bg-gray-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Archivados
                  </button>
                </div>
              </div>

              {/* Create New Service Button */}
              <Link
                href="/configurar-servicio"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Crear servicio</span>
              </Link>
            </div>
          </div>

          {/* Services List */}
          <div className="space-y-6">
            {filteredServices.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center shadow-lg border border-gray-100">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No se encontraron servicios
                </h3>
                <p className="text-gray-600 mb-6">
                  {searchTerm || statusFilter !== 'all' 
                    ? 'Intenta ajustar los filtros de búsqueda'
                    : 'Crea tu primer servicio para comenzar'
                  }
                </p>
                {!searchTerm && statusFilter === 'all' && (
                  <Link
                    href="/configurar-servicio"
                    className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Crear primer servicio
                  </Link>
                )}
              </div>
            ) : (
              filteredServices.map(service => (
                <div
                  key={service.id}
                  className={`bg-white rounded-xl p-6 shadow-lg border-2 transition-all duration-200 ${
                    service.status === 'archived' 
                      ? 'border-gray-200 opacity-75' 
                      : 'border-blue-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Service Info */}
                    <div className="flex-1">
                      <div className="flex items-start space-x-4">
                        {/* Service Image */}
                        <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          {service.image ? (
                            <Image
                              src={service.image}
                              alt={service.name}
                              width={80}
                              height={80}
                              className="rounded-lg object-cover"
                            />
                          ) : (
                            <span className="text-2xl">🛠️</span>
                          )}
                        </div>

                        {/* Service Details */}
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-900">{service.name}</h3>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              service.status === 'active'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {service.status === 'active' ? 'Activo' : 'Archivado'}
                            </span>
                            {service.isGroupService && (
                              <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                                Grupal ({service.maxParticipants} cupos)
                              </span>
                            )}
                          </div>
                          
                          <p className="text-gray-600 mb-3 line-clamp-2">{service.description}</p>
                          
                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              {service.duration} min
                            </span>
                            <span className="flex items-center">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                              </svg>
                              ${service.price.toLocaleString()}
                            </span>
                            {service.requiresDeposit && (
                              <span className="flex items-center">
                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Seña: ${service.depositAmount.toLocaleString()}
                                {service.depositType === 'percentage' && '%'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stats and Actions */}
                    <div className="flex flex-col items-end space-y-4">
                      {/* Stats */}
                      <div className="text-right">
                        <div className="text-sm text-gray-500">Reservas totales</div>
                        <div className="text-2xl font-bold text-blue-600">{service.totalBookings}</div>
                        <div className="text-sm text-gray-500">Ingresos</div>
                        <div className="text-lg font-semibold text-green-600">
                          ${service.totalRevenue.toLocaleString()}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex space-x-2">
                        <button
                          onClick={() => router.push(`/editar-servicio/${service.id}`)}
                          className="px-3 py-2 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                        >
                          Editar
                        </button>
                        
                        {service.status === 'active' ? (
                          <button
                            onClick={() => handleArchiveService(service.id)}
                            className="px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                          >
                            Archivar
                          </button>
                        ) : (
                          <button
                            onClick={() => handleActivateService(service.id)}
                            className="px-3 py-2 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                          >
                            Activar
                          </button>
                        )}
                        
                        <button
                          onClick={() => handleDeleteService(service.id)}
                          className="px-3 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Floating Chat Button */}
          <div className="fixed bottom-6 right-6 z-50">
            <button className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 