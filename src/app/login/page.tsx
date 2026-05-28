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
      const validationErrors = validateLoginForm(data);
      setErrors(validationErrors);
      
      if (validationErrors.length === 0) {
        console.log('Datos de login:', data);
        await login(data.email, data.password);
        router.push('/admin');
      }
    } catch (error) {
      console.error('Error en login:', error);
      setErrors([{ field: 'general', message: 'Error al iniciar sesion. Intenta nuevamente.' }]);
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
    <div className="min-h-screen bg-background flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary via-primary-hover to-accent p-12 flex-col justify-between relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/30 rounded-full blur-3xl" />
        </div>
        
        <div className="relative">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <span className="text-2xl font-bold text-white">turnero</span>
          </Link>
        </div>
        
        <div className="relative">
          <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
            Gestiona tu negocio de forma inteligente
          </h2>
          <p className="text-white/80 text-lg">
            Mas de 2,500 negocios confian en nosotros para automatizar sus reservas.
          </p>
        </div>
        
        <div className="relative flex items-center gap-4">
          <div className="flex -space-x-2">
            {[
              'bg-violet-400',
              'bg-orange-400',
              'bg-pink-400',
              'bg-blue-400'
            ].map((bg, i) => (
              <div key={i} className={`w-10 h-10 rounded-full ${bg} border-2 border-white/20 flex items-center justify-center text-sm font-medium text-white`}>
                {String.fromCharCode(65 + i)}
              </div>
            ))}
          </div>
          <div className="text-white/80 text-sm">
            <span className="font-semibold text-white">4.9/5</span> valoracion promedio
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="text-2xl font-bold text-foreground">turnero</span>
            </Link>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Bienvenido de vuelta
            </h1>
            <p className="text-foreground-muted">
              Inicia sesion para acceder a tu panel de control
            </p>
          </div>

          {/* Error general */}
          {getGeneralError() && (
            <div className="mb-6 p-4 bg-error-muted border border-error/20 rounded-xl flex items-center gap-3">
              <svg className="w-5 h-5 text-error shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-error text-sm">{getGeneralError()}</p>
            </div>
          )}

          {/* Formulario */}
          <Formulario 
            onSubmit={handleLogin} 
            title="" 
            submitText="Iniciar sesion"
          >
            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-foreground">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className={`w-full px-4 py-3 bg-card border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-foreground placeholder:text-foreground-subtle ${
                  getFieldError('email') 
                    ? 'border-error bg-error-muted' 
                    : 'border-border hover:border-primary/50'
                }`}
                placeholder="tu@email.com"
              />
              {getFieldError('email') && (
                <p className="text-error text-sm flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {getFieldError('email')}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-foreground">
                Contrasena
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  required
                  className={`w-full px-4 py-3 pr-12 bg-card border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-foreground placeholder:text-foreground-subtle ${
                    getFieldError('password') 
                      ? 'border-error bg-error-muted' 
                      : 'border-border hover:border-primary/50'
                  }`}
                  placeholder="Tu contrasena"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-foreground-muted hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
              {getFieldError('password') && (
                <p className="text-error text-sm flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {getFieldError('password')}
                </p>
              )}
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remember"
                  name="remember"
                  className="w-4 h-4 text-primary border-border rounded focus:ring-primary accent-primary"
                />
                <label htmlFor="remember" className="text-sm text-foreground-muted">
                  Recordarme
                </label>
              </div>
              <Link 
                href="/recuperar-password" 
                className="text-sm text-primary hover:text-primary-hover transition-colors"
              >
                Olvidaste tu contrasena?
              </Link>
            </div>
          </Formulario>

          {/* Register Link */}
          <div className="text-center mt-6">
            <p className="text-foreground-muted">
              No tienes una cuenta?{' '}
              <Link 
                href="/registro" 
                className="text-primary font-semibold hover:text-primary-hover transition-colors"
              >
                Registrate aqui
              </Link>
            </p>
          </div>

          {/* Benefits */}
          <div className="mt-8 p-6 bg-card rounded-2xl border border-border">
            <h3 className="text-base font-semibold text-foreground mb-4">
              Accede a tu negocio
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', label: 'Gestiona turnos' },
                { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', label: 'Administra clientes' },
                { icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', label: 'Ve estadisticas' },
                { icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z', label: 'Configura servicios' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary-light rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                    </svg>
                  </div>
                  <span className="text-sm text-foreground-muted">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
