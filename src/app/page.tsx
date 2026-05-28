'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import LocaleSelector from '@/components/LocaleSelector';
import { useLocale } from '@/context/LocaleContext';

export default function HomePage() {
  const { t } = useLocale();
  const [currentWord, setCurrentWord] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const words = t.words;

  useEffect(() => {
    setCurrentWord(0);
  }, [t.headlinePrefix]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentWord((prev) => (prev + 1) % words.length);
        setIsAnimating(false);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, [words.length]);

  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      title: "Agenda inteligente",
      description: "Gestiona tus citas de forma automatica, 24/7"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Gestion de clientes",
      description: "Historial completo y seguimiento personalizado"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Metricas en tiempo real",
      description: "Visualiza ingresos, reservas y tendencias"
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
      title: "Pagos integrados",
      description: "Cobra senas y pagos completos online"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-background font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-semibold text-foreground">turnero</span>
            </div>
            
            <div className="flex items-center gap-4">
              <LocaleSelector />
              
              <Link 
                href="/login"
                className="text-sm font-medium text-foreground-muted hover:text-foreground transition-colors"
              >
                Iniciar sesion
              </Link>
              
              <Link 
                href="/registro"
                className="px-4 py-2 text-sm font-medium bg-primary text-background rounded-lg hover:bg-primary-hover transition-colors"
              >
                Comenzar gratis
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative">
        {/* Background gradient */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="text-center max-w-3xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-muted rounded-full mb-8">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-primary">
                Nuevo: Integracion con WhatsApp Business
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
              {t.headlinePrefix}{' '}
              <span 
                className={`inline-block text-primary transition-all duration-300 ${
                  isAnimating 
                    ? 'opacity-0 translate-y-2' 
                    : 'opacity-100 translate-y-0'
                }`}
              >
                {words[currentWord]}?
              </span>
            </h1>
            
            {/* Description */}
            <p className="text-lg sm:text-xl text-foreground-muted mb-10 leading-relaxed max-w-2xl mx-auto text-pretty">
              {t.description}{' '}
              <span className="text-foreground font-medium">
                {t.descriptionHighlight}
              </span>
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/registro"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-background font-semibold rounded-xl hover:bg-primary-hover transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
              >
                {t.cta}
              </Link>
              
              <Link 
                href="/demo"
                className="w-full sm:w-auto px-8 py-4 bg-card border border-border text-foreground font-semibold rounded-xl hover:bg-card-hover hover:border-border-hover transition-all duration-200 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                Ver demo
              </Link>
            </div>

            {/* Social proof */}
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-foreground-muted">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-card border-2 border-background flex items-center justify-center text-xs font-medium text-foreground-muted">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span>+2,500 negocios</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-border" />
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="w-4 h-4 text-warning" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
                <span className="ml-1">4.9/5 valoracion</span>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <section className="relative border-t border-border bg-background-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Todo lo que necesitas
              </h2>
              <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
                Herramientas profesionales para gestionar tu negocio de forma eficiente
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="p-6 bg-card rounded-xl border border-border hover:border-border-hover hover:bg-card-hover transition-all duration-200 group"
                >
                  <div className="w-12 h-12 bg-primary-muted rounded-lg flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-background transition-all duration-200">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-foreground-muted">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="relative bg-card rounded-2xl border border-border p-8 sm:p-12 overflow-hidden">
              {/* Background accent */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
              
              <div className="relative text-center max-w-2xl mx-auto">
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                  Comienza hoy mismo
                </h2>
                <p className="text-lg text-foreground-muted mb-8">
                  Configuracion en minutos. Sin tarjeta de credito. Soporte en espanol.
                </p>
                <Link 
                  href="/registro"
                  className="inline-flex px-8 py-4 bg-primary text-background font-semibold rounded-xl hover:bg-primary-hover transition-all duration-200 shadow-lg shadow-primary/25"
                >
                  Crear cuenta gratis
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border bg-background-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-background font-bold">T</span>
                </div>
                <span className="text-lg font-semibold text-foreground">turnero</span>
              </div>
              
              <div className="flex items-center gap-6 text-sm text-foreground-muted">
                <Link href="/terminos" className="hover:text-foreground transition-colors">
                  Terminos
                </Link>
                <Link href="/privacidad" className="hover:text-foreground transition-colors">
                  Privacidad
                </Link>
                <Link href="/soporte" className="hover:text-foreground transition-colors">
                  Soporte
                </Link>
              </div>
              
              <p className="text-sm text-foreground-subtle">
                2024 Turnero. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
