'use client';

import { useState } from 'react';

interface FormularioProps {
  onSubmit: (data: any) => void;
  children: React.ReactNode;
  title?: string;
  submitText?: string;
  className?: string;
}

export default function Formulario({ onSubmit, children, title, submitText = 'Enviar', className = '' }: FormularioProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const formData = new FormData(e.target as HTMLFormElement);
      const data = Object.fromEntries(formData);
      await onSubmit(data);
    } catch (error) {
      console.error('Error en formulario:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`bg-card rounded-2xl border border-border p-6 md:p-8 ${className}`}>
      {title && (
        <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
          {title}
        </h2>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-5">
        {children}
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-primary to-primary-hover text-white py-3.5 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:-translate-y-0.5"
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Procesando...
            </div>
          ) : (
            submitText
          )}
        </button>
      </form>
    </div>
  );
}
