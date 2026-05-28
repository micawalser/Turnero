'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function TelefonoPage() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isValid, setIsValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handlePhoneChange = (value: string) => {
    // Remover todos los caracteres no numéricos
    const cleanNumber = value.replace(/\D/g, '');
    
    // Limitar a 15 dígitos
    const limitedNumber = cleanNumber.slice(0, 15);
    
    setPhoneNumber(limitedNumber);
    
    // Validar que tenga al menos 8 dígitos
    setIsValid(limitedNumber.length >= 8);
  };

  const formatPhoneNumber = (number: string) => {
    if (number.length === 0) return '';
    
    // Formatear según la longitud
    if (number.length <= 3) {
      return number;
    } else if (number.length <= 6) {
      return `${number.slice(0, 3)}-${number.slice(3)}`;
    } else if (number.length <= 10) {
      return `${number.slice(0, 3)}-${number.slice(3, 6)}-${number.slice(6)}`;
    } else {
      return `${number.slice(0, 3)}-${number.slice(3, 6)}-${number.slice(6, 10)}-${number.slice(10)}`;
    }
  };

  const handleContinue = async () => {
    if (isValid) {
      setIsLoading(true);
      
      // TODO: Guardar número de teléfono
      console.log('Número de teléfono:', phoneNumber);
      
      // Simular delay de procesamiento
      setTimeout(() => {
        setIsLoading(false);
        router.push('/emprendimiento');
      }, 1000);
    }
  };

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
            Tu número de contacto <span className="inline-block">📞</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Ingresa el número de teléfono que aparecerá en tu comercio
          </p>
        </div>

        {/* Phone Input Card */}
        <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 mb-8">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
              Número de teléfono
            </h2>
            <p className="text-gray-600">
              Los clientes podrán contactarte por este número
            </p>
          </div>

          {/* Phone Input */}
          <div className="mb-6">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Número de teléfono
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 text-lg">📱</span>
              </div>
              <input
                type="tel"
                id="phone"
                value={formatPhoneNumber(phoneNumber)}
                onChange={(e) => handlePhoneChange(e.target.value)}
                placeholder="Ej: 11-1234-5678"
                className={`block w-full pl-12 pr-4 py-4 text-lg border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${
                  phoneNumber.length > 0
                    ? isValid
                      ? 'border-green-500 bg-green-50'
                      : 'border-red-500 bg-red-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              />
              {phoneNumber.length > 0 && (
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  {isValid ? (
                    <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              )}
            </div>
            
            {/* Validation Message */}
            {phoneNumber.length > 0 && (
              <div className={`mt-2 text-sm ${isValid ? 'text-green-600' : 'text-red-600'}`}>
                {isValid ? (
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Número válido
                  </span>
                ) : (
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    El número debe tener al menos 8 dígitos
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Benefits */}
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              ¿Por qué necesitamos tu número?
            </h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Los clientes podrán contactarte directamente</li>
              <li>• Recibirás notificaciones de turnos por WhatsApp</li>
              <li>• Podrás confirmar o cancelar turnos fácilmente</li>
              <li>• Mejor experiencia para tus clientes</li>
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
              isValid ? 'Continuar' : 'Ingresa un número válido'
            )}
          </button>
        </div>

        {/* Back Link */}
        <div className="text-center">
          <Link 
            href="/ubicacion" 
            className="text-blue-600 hover:underline hover:text-blue-700 transition-colors"
          >
            ← Volver atrás
          </Link>
        </div>
      </div>
    </div>
  );
} 