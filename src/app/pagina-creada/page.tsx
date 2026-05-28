'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function PaginaCreadaPage() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [showCheckmark, setShowCheckmark] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Secuencia de animaciones
    const timer1 = setTimeout(() => setShowConfetti(true), 500);
    const timer2 = setTimeout(() => setShowCheckmark(true), 1000);
    const timer3 = setTimeout(() => setShowText(true), 1500);
    const timer4 = setTimeout(() => setShowButton(true), 2000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const handleConfigurarCobro = () => {
    router.push('/pagos');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4 overflow-hidden">
      <div className="max-w-2xl mx-auto relative">
        {/* Confetti Animation */}
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 50 }).map((_, i) => (
              <div
                key={i}
                className="absolute animate-bounce"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${1 + Math.random() * 2}s`,
                }}
              >
                <div className={`w-2 h-2 rounded-full ${
                  ['bg-yellow-400', 'bg-pink-400', 'bg-blue-400', 'bg-green-400', 'bg-purple-400'][Math.floor(Math.random() * 5)]
                }`} />
              </div>
            ))}
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-6">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">turnero</span>
            </div>
          </Link>
        </div>

        {/* Main Content */}
        <div className="text-center">
          {/* Success Icon */}
          <div className="mb-8">
            <div className={`relative mx-auto w-32 h-32 transition-all duration-1000 ${
              showCheckmark ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
            }`}>
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-pulse"></div>
              <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                <svg 
                  className="w-16 h-16 text-green-500 transition-all duration-500"
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          {/* Success Message */}
          <div className={`transition-all duration-1000 delay-500 ${
            showText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              ¡Ya creamos tu página! 🎉
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-lg mx-auto">
              Tu negocio ya está listo para recibir turnos online
            </p>
          </div>

          {/* Floating Elements */}
          <div className="relative mb-12">
            <div className={`absolute -top-4 -left-4 w-8 h-8 bg-yellow-400 rounded-full animate-bounce transition-all duration-1000 delay-700 ${
              showText ? 'opacity-100' : 'opacity-0'
            }`} style={{ animationDelay: '0.5s' }}></div>
            <div className={`absolute -top-2 -right-2 w-6 h-6 bg-pink-400 rounded-full animate-bounce transition-all duration-1000 delay-800 ${
              showText ? 'opacity-100' : 'opacity-0'
            }`} style={{ animationDelay: '1s' }}></div>
            <div className={`absolute -bottom-4 left-1/4 w-4 h-4 bg-blue-400 rounded-full animate-bounce transition-all duration-1000 delay-900 ${
              showText ? 'opacity-100' : 'opacity-0'
            }`} style={{ animationDelay: '1.5s' }}></div>
            <div className={`absolute -bottom-2 right-1/4 w-5 h-5 bg-purple-400 rounded-full animate-bounce transition-all duration-1000 delay-1000 ${
              showText ? 'opacity-100' : 'opacity-0'
            }`} style={{ animationDelay: '2s' }}></div>
          </div>

          {/* Features Cards */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 transition-all duration-1000 delay-1000 ${
            showText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 transform hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Turnos 24/7</h3>
              <p className="text-sm text-gray-600">Reservas automáticas</p>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 transform hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Recordatorios</h3>
              <p className="text-sm text-gray-600">SMS y WhatsApp</p>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 transform hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Reportes</h3>
              <p className="text-sm text-gray-600">Analytics completos</p>
            </div>
          </div>

          {/* Action Button */}
          <div className={`transition-all duration-1000 delay-1500 ${
            showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <button
              onClick={handleConfigurarCobro}
              className="group relative px-8 md:px-12 py-4 md:py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl text-lg md:text-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <span className="relative z-10">Configurar medios de cobro</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            
            <p className="text-sm text-gray-600 mt-4">
              Configura cómo quieres recibir los pagos de tus clientes
            </p>
          </div>
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <button className="w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        
        .animate-confetti {
          animation: confetti-fall 3s linear infinite;
        }
      `}</style>
    </div>
  );
} 