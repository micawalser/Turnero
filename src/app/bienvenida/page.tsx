'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function BienvenidaPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const features = [
    {
      icon: '🎯',
      title: 'Gestiona turnos fácilmente',
      description: 'Crea, edita y cancela turnos con un solo clic. Tu agenda nunca fue tan simple.'
    },
    {
      icon: '📱',
      title: 'Reservas 24/7',
      description: 'Tus clientes pueden reservar en cualquier momento, incluso cuando duermes.'
    },
    {
      icon: '📊',
      title: 'Analytics en tiempo real',
      description: 'Ve cómo va tu negocio con estadísticas detalladas y reportes automáticos.'
    },
    {
      icon: '💬',
      title: 'Notificaciones automáticas',
      description: 'Recordatorios por WhatsApp, email y SMS para que nadie falte.'
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % features.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-hidden">
      {/* Partículas flotantes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          >
            <div className="w-2 h-2 bg-blue-200 rounded-full opacity-60"></div>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header con animación */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="mb-8">
              <div className="flex items-center justify-center space-x-3 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-2xl transform rotate-12 hover:rotate-0 transition-transform duration-500">
                  <span className="text-white font-bold text-3xl">T</span>
                </div>
                <span className="text-4xl font-bold text-gray-900">turnero</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
                ¡Bienvenido a la{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
                  revolución
                </span>
                ! 🚀
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Tu negocio está a punto de despegar. Prepárate para una experiencia increíble.
              </p>
            </div>
          </div>

          {/* Feature destacado con animación */}
          <div className={`mb-12 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100 transform hover:scale-105 transition-transform duration-500">
              <div className="text-6xl mb-4 animate-bounce">
                {features[currentStep].icon}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {features[currentStep].title}
              </h3>
              <p className="text-lg text-gray-600 max-w-md mx-auto">
                {features[currentStep].description}
              </p>
              
              {/* Indicadores */}
              <div className="flex justify-center space-x-2 mt-6">
                {features.map((_, index) => (
                  <div
                    key={index}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentStep ? 'bg-blue-600 scale-125' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Beneficios rápidos */}
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-3">⚡</div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Configuración en 5 minutos</h4>
              <p className="text-gray-600">Empieza a recibir turnos casi inmediatamente</p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-3">💳</div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Gratis para siempre</h4>
              <p className="text-gray-600">Sin costos ocultos ni sorpresas</p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-3">🔒</div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">100% seguro</h4>
              <p className="text-gray-600">Tus datos están protegidos</p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-3">💬</div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Soporte 24/7</h4>
              <p className="text-gray-600">Estamos aquí cuando nos necesites</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className={`transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Link 
              href="/tipo-negocio"
              className="inline-block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-12 py-6 rounded-2xl text-2xl font-bold hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-110 shadow-2xl hover:shadow-3xl animate-pulse"
            >
              🚀 Empezar ahora
            </Link>
            
            <p className="text-gray-500 mt-4 text-sm">
              ¡Tu panel de control te está esperando!
            </p>
          </div>
        </div>
      </div>

      {/* Estilos para animaciones */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-bounce {
          animation: bounce 2s infinite;
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
} 