'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon: string;
  enabled: boolean;
  instructions?: string;
}

export default function PagosPage() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: 'mercadopago',
      name: 'MercadoPago',
      description: 'Pagos online con tarjeta, QR y billetera digital',
      icon: '💳',
      enabled: false
    },
    {
      id: 'transferencia',
      name: 'Transferencia bancaria',
      description: 'Transferencias directas a tu cuenta bancaria',
      icon: '🏦',
      enabled: false,
      instructions: 'Para pagos mediante transferencia transferir al alias "xxx" o al cbu "xx"'
    },
    {
      id: 'efectivo',
      name: 'Efectivo',
      description: 'Pagos en efectivo al momento del servicio',
      icon: '💵',
      enabled: false,
      instructions: 'El pago se realiza antes del servicio'
    }
  ]);

  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showCashModal, setShowCashModal] = useState(false);
  const [transferInstructions, setTransferInstructions] = useState('');
  const [cashInstructions, setCashInstructions] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleTogglePayment = (methodId: string) => {
    setPaymentMethods(prev => prev.map(method => {
      if (method.id === methodId) {
        const newEnabled = !method.enabled;
        
        // Si se está habilitando transferencia o efectivo, mostrar modal
        if (newEnabled && (methodId === 'transferencia' || methodId === 'efectivo')) {
          if (methodId === 'transferencia') {
            setTransferInstructions(method.instructions || '');
            setShowTransferModal(true);
          } else if (methodId === 'efectivo') {
            setCashInstructions(method.instructions || '');
            setShowCashModal(true);
          }
          return method; // No cambiar enabled aún
        }
        
        return { ...method, enabled: newEnabled };
      }
      return method;
    }));
  };

  const handleSaveTransferInstructions = () => {
    setPaymentMethods(prev => prev.map(method => 
      method.id === 'transferencia' 
        ? { ...method, enabled: true, instructions: transferInstructions }
        : method
    ));
    setShowTransferModal(false);
  };

  const handleSaveCashInstructions = () => {
    setPaymentMethods(prev => prev.map(method => 
      method.id === 'efectivo' 
        ? { ...method, enabled: true, instructions: cashInstructions }
        : method
    ));
    setShowCashModal(false);
  };

  const handleUseTransferTemplate = () => {
    setTransferInstructions('Para pagos mediante transferencia transferir al alias "xxx" o al cbu "xx"');
  };

  const handleUseCashTemplate = () => {
    setCashInstructions('El pago se realiza antes del servicio');
  };

  const handleContinue = async () => {
    const enabledMethods = paymentMethods.filter(method => method.enabled);
    
    if (enabledMethods.length === 0) {
      alert('Debes habilitar al menos un método de pago');
      return;
    }

    setIsLoading(true);
    
    // TODO: Guardar configuración de pagos
    console.log('Métodos de pago configurados:', enabledMethods);
    
    setTimeout(() => {
      setIsLoading(false);
      router.push('/horarios');
    }, 1000);
  };

  const enabledCount = paymentMethods.filter(method => method.enabled).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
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
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
            Medios de pago <span className="inline-block">💳</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Configura cómo quieres recibir los pagos de tus clientes
          </p>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 mb-8">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
              Métodos de pago
            </h2>
            <p className="text-gray-600">
              Selecciona los métodos que quieres habilitar
            </p>
          </div>

          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  method.enabled
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{method.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {method.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {method.description}
                      </p>
                      {method.enabled && method.instructions && (
                        <p className="text-xs text-blue-600 mt-1">
                          Instrucciones configuradas ✓
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={method.enabled}
                      onChange={() => handleTogglePayment(method.id)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            ))}
          </div>

          {/* Info Box */}
          <div className="mt-6 bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-start">
              <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <div className="text-sm text-blue-800">
                <p className="font-semibold mb-1">¿Cómo funcionan las instrucciones?</p>
                <p>Las instrucciones que configures se mostrarán a los clientes cuando realicen un pago o seña. Puedes personalizarlas completamente o usar nuestras plantillas como base.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-center mb-6">
          <button
            onClick={handleContinue}
            disabled={enabledCount === 0 || isLoading}
            className={`w-full px-8 md:px-12 py-3 md:py-4 rounded-xl text-lg md:text-xl font-semibold transition-all duration-300 transform ${
              enabledCount > 0 && !isLoading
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
              enabledCount > 0 ? `Continuar (${enabledCount} método${enabledCount > 1 ? 's' : ''} habilitado${enabledCount > 1 ? 's' : ''})` : 'Habilita al menos un método de pago'
            )}
          </button>
        </div>

        {/* Back Link */}
        <div className="text-center">
          <Link 
            href="/pagina-creada" 
            className="text-blue-600 hover:underline hover:text-blue-700 transition-colors"
          >
            ← Volver atrás
          </Link>
        </div>

        {/* Transfer Instructions Modal */}
        {showTransferModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Instrucciones de transferencia
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Estas instrucciones se mostrarán a los clientes cuando realicen un pago por transferencia.
              </p>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Instrucciones personalizadas
                </label>
                <textarea
                  value={transferInstructions}
                  onChange={(e) => setTransferInstructions(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Escribe las instrucciones para transferencias..."
                />
              </div>
              
              <div className="flex space-x-3 mb-4">
                <button
                  onClick={() => setShowTransferModal(false)}
                  className="flex-1 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
              </div>
              
              <button
                onClick={handleSaveTransferInstructions}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Guardar instrucciones
              </button>
            </div>
          </div>
        )}

        {/* Cash Instructions Modal */}
        {showCashModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Instrucciones de pago en efectivo
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Estas instrucciones se mostrarán a los clientes cuando realicen un pago en efectivo.
              </p>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Instrucciones personalizadas
                </label>
                <textarea
                  value={cashInstructions}
                  onChange={(e) => setCashInstructions(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Escribe las instrucciones para pagos en efectivo..."
                />
              </div>
              
              <div className="flex space-x-3 mb-4">
                <button
                  onClick={() => setShowCashModal(false)}
                  className="flex-1 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
              </div>
              
              <button
                onClick={handleSaveCashInstructions}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Guardar instrucciones
              </button>
            </div>
          </div>
        )}

        {/* Floating Action Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <button className="w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
} 