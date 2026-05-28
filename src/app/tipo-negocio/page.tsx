'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface BusinessType {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  examples: string[];
}

export default function TipoNegocioPage() {
  const [selectedType, setSelectedType] = useState<string>('');
  const router = useRouter();

  const businessTypes: BusinessType[] = [
    {
      id: 'belleza',
      name: 'Belleza y Estética',
      description: 'Salones de belleza, spas, esteticistas, peluquerías y más',
      icon: '💄',
      color: 'from-pink-500 to-purple-500',
      examples: ['Salón de belleza', 'Spa', 'Esteticista', 'Peluquería', 'Manicurista', 'Maquilladora']
    },
    {
      id: 'medicina',
      name: 'Medicina y Salud',
      description: 'Consultorios médicos, odontólogos, fisioterapeutas y profesionales de la salud',
      icon: '🏥',
      color: 'from-blue-500 to-cyan-500',
      examples: ['Médico', 'Odontólogo', 'Fisioterapeuta', 'Psicólogo', 'Nutricionista', 'Kinesiólogo']
    },
    {
      id: 'otros',
      name: 'Otros Servicios',
      description: 'Otros tipos de servicios profesionales y consultorios',
      icon: '⚙️',
      color: 'from-green-500 to-teal-500',
      examples: ['Abogado', 'Contador', 'Arquitecto', 'Consultor', 'Coach', 'Instructor']
    }
  ];

  const handleContinue = () => {
    if (selectedType) {
      // TODO: Guardar el tipo de negocio seleccionado
      console.log('Tipo de negocio seleccionado:', selectedType);
      
      // Redirigir a la página de ubicación
      router.push('/ubicacion');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-block mb-6">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">turnero</span>
            </div>
          </Link>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
            ¿Qué tipo de negocio tienes? 🏢
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Selecciona la categoría que mejor describe tu actividad para personalizar tu experiencia
          </p>
        </div>

        {/* Business Types */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
          {businessTypes.map((type) => (
            <div
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`relative cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                selectedType === type.id 
                  ? 'ring-4 ring-blue-500 ring-opacity-50 scale-105' 
                  : 'hover:shadow-xl'
              }`}
            >
              <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-8 shadow-lg border border-gray-100 h-full">
                {/* Icon and Selection Indicator */}
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <div className={`w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r ${type.color} rounded-lg md:rounded-xl flex items-center justify-center text-2xl md:text-3xl shadow-lg`}>
                    {type.icon}
                  </div>
                  {selectedType === type.id && (
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 md:w-4 md:h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Title and Description */}
                <h3 className="text-lg md:text-2xl font-bold text-gray-900 mb-2 md:mb-3">
                  {type.name}
                </h3>
                <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6 leading-relaxed">
                  {type.description}
                </p>

                {/* Examples */}
                <div>
                  <h4 className="text-xs md:text-sm font-semibold text-gray-700 mb-2 md:mb-3 uppercase tracking-wide">
                    Ejemplos:
                  </h4>
                  <div className="flex flex-wrap gap-1 md:gap-2">
                    {type.examples.map((example, index) => (
                      <span
                        key={index}
                        className="px-2 md:px-3 py-1 bg-gray-100 text-gray-700 text-xs md:text-sm rounded-full"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <button
            onClick={handleContinue}
            disabled={!selectedType}
            className={`px-8 md:px-12 py-3 md:py-4 rounded-xl text-lg md:text-xl font-semibold transition-all duration-300 transform ${
              selectedType
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 hover:scale-105 shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {selectedType ? 'Continuar' : 'Selecciona un tipo de negocio'}
          </button>
          
          {selectedType && (
            <p className="text-gray-500 mt-4 text-sm">
              Tipo seleccionado: <span className="font-semibold text-blue-600">
                {businessTypes.find(t => t.id === selectedType)?.name}
              </span>
            </p>
          )}
        </div>

        {/* Back Link */}
        <div className="text-center mt-8">
          <Link 
            href="/bienvenida" 
            className="text-blue-600 hover:underline hover:text-blue-700 transition-colors"
          >
            ← Volver atrás
          </Link>
        </div>
      </div>
    </div>
  );
} 