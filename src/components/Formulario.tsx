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
    <div className={`bg-white rounded-xl shadow-xl border border-gray-100 p-6 md:p-8 ${className}`}>
      {title && (
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          {title}
        </h2>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {children}
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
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