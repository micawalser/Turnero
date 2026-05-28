'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface PricingTier {
  professionals: string;
  price: number;
  description: string;
  popular?: boolean;
}

export default function ProfesionalesPage() {
  const [selectedProfessionals, setSelectedProfessionals] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const pricingTiers: PricingTier[] = [
    {
      professionals: '1',
      price: 8900,
      description: 'Para profesionales: reserva de turnos, señas y recordatorios automáticos.'
    },
    {
      professionals: '2',
      price: 14900,
      description: 'Para centros, salones y consultorios. Gestión integral de turnos para equipos.'
    },
    {
      professionals: '3',
      price: 18900,
      description: 'Para equipos en crecimiento. Gestión completa de turnos y personal.'
    },
    {
      professionals: '4',
      price: 23900,
      description: 'Para establecimientos consolidados. Administración avanzada de turnos.'
    },
    {
      professionals: '5-10',
      price: 29900,
      description: 'Para clínicas y centros de servicios. Gestión profesional de turnos.',
      popular: true
    },
    {
      professionals: '10-20',
      price: 49900,
      description: 'Para centros médicos y spas grandes. Sistema empresarial completo.'
    }
  ];

  const handleProfessionalSelect = (count: number) => {
    setSelectedProfessionals(count);
  };

  const handleContinue = async () => {
    if (selectedProfessionals > 0) {
      setIsLoading(true);
      
      // TODO: Guardar cantidad de profesionales seleccionada
      console.log('Profesionales seleccionados:', selectedProfessionals);
      
      // Simular delay de procesamiento
      setTimeout(() => {
        setIsLoading(false);
        router.push('/pagina-creada');
      }, 1000);
    }
  };

  const getSelectedTier = () => {
    if (selectedProfessionals === 0) return null;
    if (selectedProfessionals === 1) return pricingTiers[0];
    if (selectedProfessionals === 2) return pricingTiers[1];
    if (selectedProfessionals === 3) return pricingTiers[2];
    if (selectedProfessionals === 4) return pricingTiers[3];
    if (selectedProfessionals >= 5 && selectedProfessionals <= 10) return pricingTiers[4];
    if (selectedProfessionals > 10) return pricingTiers[5];
    return null;
  };

  const handleIncrement = () => {
    if (selectedProfessionals < 20) {
      setSelectedProfessionals(selectedProfessionals + 1);
    }
  };

  const handleDecrement = () => {
    if (selectedProfessionals > 0) {
      setSelectedProfessionals(selectedProfessionals - 1);
    }
  };

  const selectedTier = getSelectedTier();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <Link href="/" className="inline-block mb-6">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">turnero</span>
            </div>
          </Link>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
            ¿Cuántos profesionales? <span className="inline-block">👥</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Selecciona la cantidad de profesionales que brindarán servicios
          </p>
        </div>

        {/* Professional Selection */}
        <div className="mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 text-center mb-4">
            ¿Cuántos profesionales ofrecen servicios en tu negocio?
          </h2>
          
          {/* Professional Count Selector */}
          <div className="max-w-xs mx-auto mb-6">
            <div className="flex items-center justify-between bg-white rounded-xl border-2 border-gray-200 p-2">
              <button
                onClick={handleDecrement}
                disabled={selectedProfessionals === 0}
                className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              
              <div className="text-center flex-1 px-4">
                <div className="text-lg md:text-xl font-semibold text-gray-900">
                  {selectedProfessionals} {selectedProfessionals === 1 ? 'profesional' : 'profesionales'}
                </div>
              </div>
              
              <button
                onClick={handleIncrement}
                disabled={selectedProfessionals === 20}
                className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Display */}
        {selectedProfessionals > 0 && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 mb-6">
            <div className="p-6">
              <div className="text-center">
                <div className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                  {selectedTier?.professionals === '1' ? 'Profesional' : 'Negocio'}
                </div>
                <div className="text-blue-600 text-sm md:text-base mb-3">
                  {selectedTier?.description}
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                  ${selectedTier?.price.toLocaleString('es-AR')}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  /mes
                </div>
                <div className="text-xs text-gray-500">
                  IVA incluido.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Benefits Section */}
        <div className="bg-blue-50 rounded-xl p-4 mb-6">
          <div className="space-y-2">
            <div className="flex items-start">
              <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-sm text-gray-700">
                Cuentas con 14 días de prueba gratis para familiarizarte con la plataforma
              </span>
            </div>
            <div className="flex items-start">
              <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-sm text-gray-700">
                ¡Los planes cuentan con reservas de turnos ilimitadas, sin comisiones!
              </span>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-center mb-6">
          <button
            onClick={handleContinue}
            disabled={selectedProfessionals === 0 || isLoading}
            className={`w-full px-8 md:px-12 py-3 md:py-4 rounded-xl text-lg md:text-xl font-semibold transition-all duration-300 transform ${
              selectedProfessionals > 0 && !isLoading
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 hover:scale-105 shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Procesando...
              </div>
            ) : (
              selectedProfessionals > 0 ? 'Continuar' : 'Selecciona cantidad de profesionales'
            )}
          </button>
        </div>

        {/* Back Link */}
        <div className="text-center">
          <Link 
            href="/emprendimiento" 
            className="text-blue-600 hover:underline hover:text-blue-700 transition-colors"
          >
            ← Volver atrás
          </Link>
        </div>

        {/* Floating Chat Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <button className="w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
} 