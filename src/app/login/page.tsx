'use client';

import { useState } from 'react';
import Link from 'next/link';
import Formulario from '@/components/Formulario';
import { validateLoginForm, ValidationError } from '@/lib/validations';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (data: any) => {
    setIsLoading(true);
    setErrors([]);
    
    try {
      // Validar formulario
      const validationErrors = validateLoginForm(data);
      setErrors(validationErrors);
      
      if (validationErrors.length === 0) {
        // TODO: Implementar lógica de login con backend
        console.log('Datos de login:', data);
        
        // Simular login exitoso
        await login(data.email, data.password);
        
        // Redirigir al dashboard o página principal
        router.push('/admin');
      }
    } catch (error) {
      console.error('Error en login:', error);
      setErrors([{ field: 'general', message: 'Error al iniciar sesión. Intenta nuevamente.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const getFieldError = (fieldName: string) => {
    return errors.find(error => error.field === fieldName)?.message;
  };

  const getGeneralError = () => {
    return errors.find(error => error.field === 'general')?.message;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-md mx-auto">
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
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            ¡Bienvenido de vuelta! 👋
          </h1>
          <p className="text-gray-600">
            Inicia sesión para acceder a tu panel de control
          </p>
        </div>

        {/* Error general */}
        {getGeneralError() && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm flex items-center">
              <span className="mr-2">⚠️</span>
              {getGeneralError()}
            </p>
          </div>
        )}

        {/* Formulario */}
        <Formulario 
          onSubmit={handleLogin} 
          title="" 
          submitText="Iniciar sesión"
        >
          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                getFieldError('email') 
                  ? 'border-red-300 bg-red-50' 
                  : 'border-gray-300 hover:border-blue-400'
              }`}
              placeholder="tu@email.com"
            />
            {getFieldError('email') && (
              <p className="text-red-500 text-sm flex items-center">
                <span className="mr-1">⚠️</span>
                {getFieldError('email')}
              </p>
            )}
          </div>

          {/* Contraseña */}
          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Contraseña
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                required
                className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                  getFieldError('password') 
                    ? 'border-red-300 bg-red-50' 
                    : 'border-gray-300 hover:border-blue-400'
                }`}
                placeholder="Tu contraseña"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {getFieldError('password') && (
              <p className="text-red-500 text-sm flex items-center">
                <span className="mr-1">⚠️</span>
                {getFieldError('password')}
              </p>
            )}
          </div>

          {/* Recordar contraseña */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="remember"
                name="remember"
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="remember" className="text-sm text-gray-600">
                Recordarme
              </label>
            </div>
            <Link 
              href="/recuperar-password" 
              className="text-sm text-blue-600 hover:underline hover:text-blue-700"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
        </Formulario>

        {/* Registro Link */}
        <div className="text-center mt-6">
          <p className="text-gray-600">
            ¿No tienes una cuenta?{' '}
            <Link 
              href="/registro" 
              className="text-blue-600 font-semibold hover:underline hover:text-blue-700 transition-colors"
            >
              Regístrate aquí
            </Link>
          </p>
        </div>

        {/* Beneficios rápidos */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
            🚀 Accede a tu negocio
          </h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📊</span>
              <span className="text-sm text-gray-600">Gestiona tus turnos</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-2xl">👥</span>
              <span className="text-sm text-gray-600">Administra clientes</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-2xl">📈</span>
              <span className="text-sm text-gray-600">Ve tus estadísticas</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-2xl">⚙️</span>
              <span className="text-sm text-gray-600">Configura servicios</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 