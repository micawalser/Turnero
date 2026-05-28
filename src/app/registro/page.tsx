'use client';

import { useState } from 'react';
import Link from 'next/link';
import Formulario from '@/components/Formulario';
import { validateRegisterForm, ValidationError } from '@/lib/validations';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function RegistroPage() {
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleRegister = async (data: any) => {
    setIsLoading(true);
    setErrors([]);
    
    try {
      // Validar formulario
      const validationErrors = validateRegisterForm(data);
      setErrors(validationErrors);
      
      if (validationErrors.length === 0) {
        // TODO: Implementar lógica de registro con backend
        console.log('Datos de registro:', data);
        
        // Simular registro exitoso
        await register(data);
        
        // Redirigir a la selección de tipo de negocio
        router.push('/tipo-negocio');
      }
    } catch (error) {
      console.error('Error en registro:', error);
      setErrors([{ field: 'general', message: 'Error al crear la cuenta. Intenta nuevamente.' }]);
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
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4 shadow-lg">
            <span className="text-2xl text-white">🚀</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Crear cuenta
          </h1>
          <p className="text-gray-600">
            Únete a turnero y comienza a gestionar tus turnos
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

        {/* Formulario de registro */}
        <Formulario 
          onSubmit={handleRegister} 
          title="" 
          submitText="Crear cuenta"
        >
          {/* Nombre */}
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Nombre completo
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                getFieldError('name') 
                  ? 'border-red-300 bg-red-50' 
                  : 'border-gray-300 hover:border-blue-400'
              }`}
              placeholder="Tu nombre completo"
            />
            {getFieldError('name') && (
              <p className="text-red-500 text-sm flex items-center">
                <span className="mr-1">⚠️</span>
                {getFieldError('name')}
              </p>
            )}
          </div>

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

          {/* Teléfono */}
          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
              Teléfono (opcional)
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                getFieldError('phone') 
                  ? 'border-red-300 bg-red-50' 
                  : 'border-gray-300 hover:border-blue-400'
              }`}
              placeholder="+54 11 1234-5678"
            />
            {getFieldError('phone') && (
              <p className="text-red-500 text-sm flex items-center">
                <span className="mr-1">⚠️</span>
                {getFieldError('phone')}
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
                placeholder="Mínimo 8 caracteres"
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

          {/* Confirmar contraseña */}
          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
              Confirmar contraseña
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                required
                className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                  getFieldError('confirmPassword') 
                    ? 'border-red-300 bg-red-50' 
                    : 'border-gray-300 hover:border-blue-400'
                }`}
                placeholder="Repite tu contraseña"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {getFieldError('confirmPassword') && (
              <p className="text-red-500 text-sm flex items-center">
                <span className="mr-1">⚠️</span>
                {getFieldError('confirmPassword')}
              </p>
            )}
          </div>

          {/* Términos y condiciones */}
          <div className="flex items-start space-x-3">
            <input
              type="checkbox"
              id="terms"
              name="terms"
              required
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1"
            />
            <label htmlFor="terms" className="text-sm text-gray-600">
              Acepto los{' '}
              <Link href="/terminos" className="text-blue-600 hover:underline">
                términos y condiciones
              </Link>
              {' '}y la{' '}
              <Link href="/privacidad" className="text-blue-600 hover:underline">
                política de privacidad
              </Link>
            </label>
          </div>
        </Formulario>

        {/* Login Link */}
        <div className="text-center mt-6">
          <p className="text-gray-600">
            ¿Ya tienes una cuenta?{' '}
            <Link 
              href="/login" 
              className="text-blue-600 font-semibold hover:underline hover:text-blue-700 transition-colors"
            >
              Inicia sesión aquí
            </Link>
          </p>
        </div>

        {/* Beneficios */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
            ¿Por qué elegir turnero?
          </h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <span className="text-green-500 text-xl">✅</span>
              <span className="text-sm text-gray-600">Configuración en minutos</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-green-500 text-xl">✅</span>
              <span className="text-sm text-gray-600">Reservas 24/7 automáticas</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-green-500 text-xl">✅</span>
              <span className="text-sm text-gray-600">Sin comisiones ocultas</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-green-500 text-xl">✅</span>
              <span className="text-sm text-gray-600">Soporte personalizado</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}