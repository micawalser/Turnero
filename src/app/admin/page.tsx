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
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  const [services, setServices] = useState<Service[]>([
    {
      id: '1',
      name: 'Masaje relajante',
      description: 'Masaje terapeutico para aliviar el estres y la tension muscular',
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
      description: 'Asesoramiento personalizado en nutricion y alimentacion',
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
    if (confirm('Estas seguro de que quieres eliminar este servicio? Esta accion no se puede deshacer.')) {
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
    <div className="min-h-screen bg-background">
      {/* Admin Navbar */}
      <AdminNavbar onMenuClick={() => setSidebarOpen(true)} />

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Content */}
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Panel de administracion
            </h1>
            <p className="text-foreground-muted">
              Gestiona tus servicios y visualiza el rendimiento de tu negocio
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-card rounded-2xl p-5 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground-muted">Servicios activos</p>
                  <p className="text-2xl font-bold text-primary mt-1">{activeServices}</p>
                </div>
                <div className="w-11 h-11 bg-primary-light rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-5 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground-muted">Archivados</p>
                  <p className="text-2xl font-bold text-foreground-subtle mt-1">{archivedServices}</p>
                </div>
                <div className="w-11 h-11 bg-background-secondary rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-foreground-subtle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-5 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground-muted">Total reservas</p>
                  <p className="text-2xl font-bold text-accent mt-1">
                    {services.reduce((sum, service) => sum + service.totalBookings, 0)}
                  </p>
                </div>
                <div className="w-11 h-11 bg-accent-light rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-5 border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground-muted">Ingresos totales</p>
                  <p className="text-2xl font-bold text-success mt-1">
                    ${totalRevenue.toLocaleString()}
                  </p>
                </div>
                <div className="w-11 h-11 bg-success-muted rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-card rounded-2xl p-5 border border-border mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex flex-col sm:flex-row gap-3 flex-1">
                {/* Search */}
                <div className="flex-1 max-w-md">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Buscar servicios..."
                      className="w-full pl-10 pr-4 py-2.5 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-foreground placeholder:text-foreground-subtle"
                    />
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                      <svg className="w-5 h-5 text-foreground-subtle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Status Filter */}
                <div className="flex gap-2">
                  {[
                    { value: 'all', label: 'Todos' },
                    { value: 'active', label: 'Activos' },
                    { value: 'archived', label: 'Archivados' }
                  ].map((filter) => (
                    <button
                      key={filter.value}
                      onClick={() => setStatusFilter(filter.value as typeof statusFilter)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        statusFilter === filter.value
                          ? 'bg-primary text-white'
                          : 'bg-background-secondary text-foreground-muted hover:bg-background-tertiary'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Create New Service Button */}
              <Link
                href="/configurar-servicio"
                className="px-5 py-2.5 bg-gradient-to-r from-primary to-primary-hover text-white rounded-xl font-medium hover:shadow-lg hover:shadow-primary/25 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Crear servicio</span>
              </Link>
            </div>
          </div>

          {/* Services List */}
          <div className="space-y-4">
            {filteredServices.length === 0 ? (
              <div className="bg-card rounded-2xl p-12 text-center border border-border">
                <div className="w-16 h-16 bg-background-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-foreground-subtle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  No se encontraron servicios
                </h3>
                <p className="text-foreground-muted mb-6">
                  {searchTerm || statusFilter !== 'all' 
                    ? 'Intenta ajustar los filtros de busqueda'
                    : 'Crea tu primer servicio para comenzar'
                  }
                </p>
                {!searchTerm && statusFilter === 'all' && (
                  <Link
                    href="/configurar-servicio"
                    className="inline-flex items-center px-5 py-2.5 bg-primary text-white rounded-xl font-medium hover:bg-primary-hover transition-colors"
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
                  className={`bg-card rounded-2xl p-5 border transition-all duration-200 ${
                    service.status === 'archived' 
                      ? 'border-border opacity-70' 
                      : 'border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Service Info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        {/* Service Image */}
                        <div className="w-16 h-16 bg-gradient-to-br from-primary-light to-accent-light rounded-xl flex items-center justify-center shrink-0">
                          {service.image ? (
                            <Image
                              src={service.image}
                              alt={service.name}
                              width={64}
                              height={64}
                              className="rounded-xl object-cover"
                            />
                          ) : (
                            <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                          )}
                        </div>

                        {/* Service Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <h3 className="text-lg font-semibold text-foreground">{service.name}</h3>
                            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                              service.status === 'active'
                                ? 'bg-success-muted text-success'
                                : 'bg-background-secondary text-foreground-subtle'
                            }`}>
                              {service.status === 'active' ? 'Activo' : 'Archivado'}
                            </span>
                            {service.isGroupService && (
                              <span className="px-2 py-0.5 text-xs font-medium bg-accent-light text-accent rounded-full">
                                Grupal ({service.maxParticipants} cupos)
                              </span>
                            )}
                          </div>
                          
                          <p className="text-foreground-muted text-sm mb-3 line-clamp-1">{service.description}</p>
                          
                          <div className="flex flex-wrap items-center gap-4 text-sm text-foreground-muted">
                            <span className="flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              {service.duration} min
                            </span>
                            <span className="flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                              </svg>
                              ${service.price.toLocaleString()}
                            </span>
                            {service.requiresDeposit && (
                              <span className="flex items-center gap-1">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Sena: ${service.depositAmount.toLocaleString()}
                                {service.depositType === 'percentage' && '%'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stats and Actions */}
                    <div className="flex items-center gap-6">
                      {/* Stats */}
                      <div className="hidden sm:flex items-center gap-6 text-center">
                        <div>
                          <div className="text-xs text-foreground-muted">Reservas</div>
                          <div className="text-xl font-bold text-accent">{service.totalBookings}</div>
                        </div>
                        <div>
                          <div className="text-xs text-foreground-muted">Ingresos</div>
                          <div className="text-xl font-bold text-success">${service.totalRevenue.toLocaleString()}</div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => router.push(`/editar-servicio/${service.id}`)}
                          className="p-2 rounded-lg bg-primary-light text-primary hover:bg-primary hover:text-white transition-colors"
                          title="Editar"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        
                        {service.status === 'active' ? (
                          <button
                            onClick={() => handleArchiveService(service.id)}
                            className="p-2 rounded-lg bg-background-secondary text-foreground-muted hover:bg-background-tertiary transition-colors"
                            title="Archivar"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                            </svg>
                          </button>
                        ) : (
                          <button
                            onClick={() => handleActivateService(service.id)}
                            className="p-2 rounded-lg bg-success-muted text-success hover:bg-success hover:text-white transition-colors"
                            title="Activar"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                        )}
                        
                        <button
                          onClick={() => handleDeleteService(service.id)}
                          className="p-2 rounded-lg bg-error-muted text-error hover:bg-error hover:text-white transition-colors"
                          title="Eliminar"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Floating Chat Button */}
          <div className="fixed bottom-6 right-6 z-30">
            <button className="w-14 h-14 bg-gradient-to-br from-primary to-accent text-white rounded-2xl shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-200 flex items-center justify-center hover:-translate-y-0.5">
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
