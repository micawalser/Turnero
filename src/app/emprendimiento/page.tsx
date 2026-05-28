'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function EmprendimientoPage() {
  const [businessName, setBusinessName] = useState('');
  const [description, setDescription] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [isValid, setIsValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [urlError, setUrlError] = useState('');
  const router = useRouter();

  // Generar sugerencias de URL basadas en el nombre del negocio
  const generateUrlSuggestions = (name: string) => {
    if (!name.trim()) return [];
    
    const cleanName = name
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '') // Remover caracteres especiales
      .replace(/\s+/g, '-') // Reemplazar espacios con guiones
      .replace(/-+/g, '-') // Remover guiones múltiples
      .replace(/^-|-$/g, ''); // Remover guiones al inicio/final
    
    const suggestions = [
      cleanName,
      cleanName.replace(/-/g, ''),
      cleanName.split('-').slice(0, 2).join('-'), // Primeras dos palabras
      cleanName.split('-')[0], // Primera palabra
    ].filter((s, index, arr) => s && arr.indexOf(s) === index); // Remover duplicados
    
    return suggestions.slice(0, 3);
  };

  const validateUrl = (url: string) => {
    if (!url.trim()) {
      setUrlError('La URL es requerida');
      return false;
    }
    
    if (url.length < 3) {
      setUrlError('La URL debe tener al menos 3 caracteres');
      return false;
    }
    
    if (url.length > 20) {
      setUrlError('La URL debe tener máximo 20 caracteres');
      return false;
    }
    
    if (!/^[a-z0-9-]+$/.test(url)) {
      setUrlError('Solo letras minúsculas, números y guiones');
      return false;
    }
    
    if (url.startsWith('-') || url.endsWith('-')) {
      setUrlError('No puede empezar o terminar con guión');
      return false;
    }
    
    if (url.includes('--')) {
      setUrlError('No puede tener guiones consecutivos');
      return false;
    }
    
    setUrlError('');
    return true;
  };

  const handleUrlChange = (value: string) => {
    const cleanUrl = value
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '') // Solo letras, números y guiones
      .replace(/-+/g, '-') // Remover guiones múltiples
      .replace(/^-|-$/g, ''); // Remover guiones al inicio/final
    
    setCustomUrl(cleanUrl);
    validateUrl(cleanUrl);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setCustomUrl(suggestion);
    validateUrl(suggestion);
  };

  useEffect(() => {
    const isFormValid = businessName.trim().length >= 3 && 
                       description.trim().length >= 10 && 
                       validateUrl(customUrl);
    setIsValid(isFormValid);
  }, [businessName, description, customUrl]);

  const handleContinue = async () => {
    if (isValid) {
      setIsLoading(true);
      
      // TODO: Guardar información del emprendimiento
      console.log('Información del emprendimiento:', {
        businessName,
        description,
        customUrl
      });
      
      // Simular delay de procesamiento
      setTimeout(() => {
        setIsLoading(false);
        router.push('/profesionales');
      }, 1000);
    }
  };

  const urlSuggestions = generateUrlSuggestions(businessName);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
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
            Tu emprendimiento <span className="inline-block">🏪</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Cuéntanos sobre tu negocio y personaliza tu URL
          </p>
        </div>

        {/* Business Info Card */}
        <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 mb-8">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
              Información del negocio
            </h2>
            <p className="text-gray-600">
              Configura los datos básicos de tu emprendimiento
            </p>
          </div>

          {/* Business Name */}
          <div className="mb-6">
            <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-2">
              Nombre del emprendimiento *
            </label>
            <input
              type="text"
              id="businessName"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Ej: Belleza Express, Dr. García, Spa Relax"
              className="block w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
            />
            {businessName.length > 0 && businessName.length < 3 && (
              <p className="mt-1 text-sm text-red-600">El nombre debe tener al menos 3 caracteres</p>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Descripción del negocio *
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe brevemente qué servicios ofreces, tu especialidad, horarios, etc."
              rows={4}
              className="block w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 resize-none"
            />
            <div className="mt-1 text-sm text-gray-500">
              {description.length}/200 caracteres
            </div>
            {description.length > 0 && description.length < 10 && (
              <p className="mt-1 text-sm text-red-600">La descripción debe tener al menos 10 caracteres</p>
            )}
          </div>

          {/* Custom URL */}
          <div className="mb-6">
            <label htmlFor="customUrl" className="block text-sm font-medium text-gray-700 mb-2">
              URL personalizada *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 text-sm">www.turnero.com/</span>
              </div>
              <input
                type="text"
                id="customUrl"
                value={customUrl}
                onChange={(e) => handleUrlChange(e.target.value)}
                placeholder="tu-negocio"
                className="block w-full pl-36 pr-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              />
            </div>
            
            {/* URL Suggestions */}
            {businessName.length > 0 && urlSuggestions.length > 0 && (
              <div className="mt-3">
                <p className="text-sm text-gray-600 mb-2">Sugerencias basadas en tu nombre:</p>
                <div className="flex flex-wrap gap-2">
                  {urlSuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {/* URL Error */}
            {urlError && (
              <p className="mt-1 text-sm text-red-600">{urlError}</p>
            )}
            
            {/* URL Preview */}
            {customUrl && !urlError && (
              <div className="mt-2 p-2 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Tu URL será:</p>
                <p className="text-sm font-mono text-blue-600">www.turnero.com/{customUrl}</p>
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <h3 className="font-semibold text-yellow-900 mb-2 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              Consejos para tu URL:
            </h3>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• Usa tu nombre de marca o Instagram</li>
              <li>• Manténla breve y fácil de recordar</li>
              <li>• Solo letras minúsculas, números y guiones</li>
              <li>• Ejemplos: belleza-express, dr-garcia, spa-relax</li>
            </ul>
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-center mb-6">
          <button
            onClick={handleContinue}
            disabled={!isValid || isLoading}
            className={`w-full px-8 md:px-12 py-3 md:py-4 rounded-xl text-lg md:text-xl font-semibold transition-all duration-300 transform ${
              isValid && !isLoading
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
              isValid ? 'Continuar' : 'Completa todos los campos'
            )}
          </button>
        </div>

        {/* Back Link */}
        <div className="text-center">
          <Link 
            href="/telefono" 
            className="text-blue-600 hover:underline hover:text-blue-700 transition-colors"
          >
            ← Volver atrás
          </Link>
        </div>
      </div>
    </div>
  );
} 