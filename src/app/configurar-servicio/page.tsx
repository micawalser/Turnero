'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface ServiceFormData {
  name: string;
  description: string;
  image: File | null;
  imagePreview: string | null;
  duration: number;
  isGroupService: boolean;
  maxParticipants: number;
  address: {
    province: string;
    street: string;
    instructions: string;
  };
  price: number;
  requiresDeposit: boolean;
  depositType: 'fixed' | 'percentage';
  depositAmount: number;
  acceptedPaymentMethods: string[];
}

const provinces = [
  'Buenos Aires', 'CABA', 'Catamarca', 'Chaco', 'Chubut', 'Córdoba', 
  'Corrientes', 'Entre Ríos', 'Formosa', 'Jujuy', 'La Pampa', 'La Rioja',
  'Mendoza', 'Misiones', 'Neuquén', 'Río Negro', 'Salta', 'San Juan',
  'San Luis', 'Santa Cruz', 'Santa Fe', 'Santiago del Estero', 'Tierra del Fuego', 'Tucumán'
];

const paymentMethods = [
  { id: 'mercadopago', name: 'MercadoPago', icon: '💳' },
  { id: 'transfer', name: 'Transferencia bancaria', icon: '🏦' },
  { id: 'cash', name: 'Efectivo', icon: '💵' }
];

export default function ConfigurarServicioPage() {
  const [formData, setFormData] = useState<ServiceFormData>({
    name: '',
    description: '',
    image: null,
    imagePreview: null,
    duration: 60,
    isGroupService: false,
    maxParticipants: 1,
    address: {
      province: '',
      street: '',
      instructions: ''
    },
    price: 0,
    requiresDeposit: false,
    depositType: 'fixed',
    depositAmount: 0,
    acceptedPaymentMethods: []
  });

  const [errors, setErrors] = useState<Partial<ServiceFormData>>({});
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleInputChange = (field: keyof ServiceFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  const handleNumberInput = (field: 'duration' | 'maxParticipants' | 'price' | 'depositAmount', value: string) => {
    const numValue = field === 'depositAmount' ? parseFloat(value) || 0 : parseInt(value) || 0;
    setFormData(prev => ({
      ...prev,
      [field]: numValue
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  const handleAddressChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      address: {
        ...prev.address,
        [field]: value
      }
    }));
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('La imagen debe ser menor a 5MB');
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Por favor selecciona una imagen válida');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          image: file,
          imagePreview: e.target?.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setFormData(prev => ({
      ...prev,
      image: null,
      imagePreview: null
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handlePaymentMethodToggle = (methodId: string) => {
    console.log('Toggling payment method:', methodId);
    setFormData(prev => {
      const newMethods = prev.acceptedPaymentMethods.includes(methodId)
        ? prev.acceptedPaymentMethods.filter(id => id !== methodId)
        : [...prev.acceptedPaymentMethods, methodId];
      console.log('New payment methods:', newMethods);
      return {
        ...prev,
        acceptedPaymentMethods: newMethods
      };
    });
  };

  const calculateDepositAmount = () => {
    if (!formData.requiresDeposit) return 0;
    
    if (formData.depositType === 'fixed') {
      return formData.depositAmount;
    } else {
      return (formData.price * formData.depositAmount) / 100;
    }
  };

  const validateForm = () => {
    const newErrors: Partial<ServiceFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre del servicio es requerido';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'La descripción es requerida';
    }

    if (formData.duration < 15) {
      newErrors.duration = 'La duración mínima es 15 minutos';
    }

    if (!formData.address.province) {
      newErrors.address = { ...newErrors.address, province: 'Selecciona una provincia' };
    }

    if (!formData.address.street.trim()) {
      newErrors.address = { ...newErrors.address, street: 'La dirección es requerida' };
    }

    if (formData.price <= 0) {
      newErrors.price = 'El precio debe ser mayor a 0';
    }

    if (formData.requiresDeposit) {
      if (formData.depositAmount <= 0) {
        newErrors.depositAmount = 'El monto de la seña debe ser mayor a 0';
      }
      
      if (formData.depositType === 'percentage' && formData.depositAmount > 100) {
        newErrors.depositAmount = 'El porcentaje no puede ser mayor al 100%';
      }
    }

    if (formData.requiresDeposit && formData.acceptedPaymentMethods.length === 0) {
      newErrors.acceptedPaymentMethods = 'Debes seleccionar al menos un medio de pago';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // TODO: Guardar servicio en backend
    console.log('Servicio a crear:', formData);
    
    setTimeout(() => {
      setIsLoading(false);
      router.push('/admin');
    }, 1000);
  };

  const depositAmount = calculateDepositAmount();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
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
            Crear servicio <span className="inline-block">✨</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Configura los detalles de tu servicio para que los clientes puedan reservar
          </p>
        </div>

        {/* Service Configuration Form */}
        <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 mb-8">
          <div className="space-y-8">
            {/* Basic Information */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-blue-600 font-semibold">1</span>
                </span>
                Información básica
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre del servicio *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.name ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Ej: Masaje relajante"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duración (minutos) *
                  </label>
                                      <input
                      type="number"
                      value={formData.duration}
                      onChange={(e) => handleNumberInput('duration', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        errors.duration ? 'border-red-500' : 'border-gray-300'
                      }`}
                      min="15"
                      step="15"
                    />
                  {errors.duration && (
                    <p className="text-red-500 text-sm mt-1">{errors.duration}</p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={4}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.description ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Describe tu servicio, qué incluye, beneficios, etc."
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                )}
              </div>

              {/* Image Upload */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Imagen del servicio (opcional)
                </label>
                <div className="space-y-4">
                  {formData.imagePreview ? (
                    <div className="relative">
                      <Image
                        src={formData.imagePreview}
                        alt="Preview"
                        width={200}
                        height={150}
                        className="rounded-lg object-cover"
                      />
                      <button
                        onClick={removeImage}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Seleccionar imagen
                      </button>
                      <p className="text-sm text-gray-500 mt-2">
                        Máximo 5MB. Formatos: JPG, PNG, GIF
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Service Type */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-600 font-semibold">2</span>
                </span>
                Tipo de servicio
              </h3>
              
              <div className="space-y-4">
                <label className="relative flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/50 ${
                  !formData.isGroupService ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                }">
                  <input
                    type="radio"
                    checked={!formData.isGroupService}
                    onChange={() => handleInputChange('isGroupService', false)}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-center w-6 h-6 border-2 rounded-full mr-4 transition-all duration-200 ${
                    !formData.isGroupService ? 'border-blue-500' : 'border-gray-300'
                  }">
                    {!formData.isGroupService && (
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 text-lg">Servicio individual</div>
                    <div className="text-sm text-gray-600 mt-1">Un cliente por turno</div>
                  </div>
                  <div className="text-2xl ml-3">👤</div>
                </label>

                <label className="relative flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/50 ${
                  formData.isGroupService ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                }">
                  <input
                    type="radio"
                    checked={formData.isGroupService}
                    onChange={() => handleInputChange('isGroupService', true)}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-center w-6 h-6 border-2 rounded-full mr-4 transition-all duration-200 ${
                    formData.isGroupService ? 'border-blue-500' : 'border-gray-300'
                  }">
                    {formData.isGroupService && (
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 text-lg">Servicio grupal</div>
                    <div className="text-sm text-gray-600 mt-1">Múltiples clientes por turno</div>
                  </div>
                  <div className="text-2xl ml-3">👥</div>
                </label>

                {formData.isGroupService && (
                  <div className="ml-6 mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Número máximo de participantes
                    </label>
                                          <input
                        type="number"
                        value={formData.maxParticipants}
                        onChange={(e) => handleNumberInput('maxParticipants', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        min="2"
                        max="50"
                      />
                    <p className="text-sm text-gray-500 mt-1">
                      Este será el número de cupos disponibles por turno
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Location */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-purple-600 font-semibold">3</span>
                </span>
                Ubicación
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Provincia *
                  </label>
                  <select
                    value={formData.address.province}
                    onChange={(e) => handleAddressChange('province', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.address?.province ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Selecciona una provincia</option>
                    {provinces.map(province => (
                      <option key={province} value={province}>{province}</option>
                    ))}
                  </select>
                  {errors.address?.province && (
                    <p className="text-red-500 text-sm mt-1">{errors.address.province}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dirección *
                  </label>
                  <input
                    type="text"
                    value={formData.address.street}
                    onChange={(e) => handleAddressChange('street', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.address?.street ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Calle, número, piso, etc."
                  />
                  {errors.address?.street && (
                    <p className="text-red-500 text-sm mt-1">{errors.address.street}</p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Indicaciones adicionales (opcional)
                </label>
                <textarea
                  value={formData.address.instructions}
                  onChange={(e) => handleAddressChange('instructions', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Puntos de referencia, cómo llegar, etc."
                />
              </div>
            </div>

            {/* Pricing */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-yellow-600 font-semibold">4</span>
                </span>
                Precios y pagos
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Precio total del servicio *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                                          <input
                        type="number"
                        value={formData.price}
                        onChange={(e) => handleNumberInput('price', e.target.value)}
                        className={`w-full pl-8 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                          errors.price ? 'border-red-500' : 'border-gray-300'
                        }`}
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                      />
                  </div>
                  {errors.price && (
                    <p className="text-red-500 text-sm mt-1">{errors.price}</p>
                  )}
                </div>

                {/* Deposit Configuration */}
                <div className="space-y-4">
                  <label className="relative flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-green-300 hover:bg-green-50/50 ${
                    formData.requiresDeposit ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'
                  }">
                    <input
                      type="checkbox"
                      checked={formData.requiresDeposit}
                      onChange={(e) => handleInputChange('requiresDeposit', e.target.checked)}
                      className="sr-only"
                    />
                    <div className="flex items-center justify-center w-6 h-6 border-2 rounded mr-4 transition-all duration-200 ${
                      formData.requiresDeposit ? 'border-green-500 bg-green-500' : 'border-gray-300'
                    }">
                      {formData.requiresDeposit && (
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 text-lg">Solicitar seña</div>
                      <div className="text-sm text-gray-600 mt-1">Los clientes deberán pagar una seña para confirmar el turno</div>
                    </div>
                    <div className="text-2xl ml-3">💰</div>
                  </label>

                  {formData.requiresDeposit && (
                    <div className="ml-6 space-y-4 p-4 bg-gray-50 rounded-lg">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Tipo de seña
                        </label>
                        <div className="space-y-3">
                          <label className="relative flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/50 ${
                            formData.depositType === 'fixed' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                          }">
                            <input
                              type="radio"
                              checked={formData.depositType === 'fixed'}
                              onChange={() => handleInputChange('depositType', 'fixed')}
                              className="sr-only"
                            />
                            <div className="flex items-center justify-center w-5 h-5 border-2 rounded-full mr-3 transition-all duration-200 ${
                              formData.depositType === 'fixed' ? 'border-blue-500' : 'border-gray-300'
                            }">
                              {formData.depositType === 'fixed' && (
                                <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
                              )}
                            </div>
                            <span className="font-medium text-gray-900">Monto fijo</span>
                          </label>
                          <label className="relative flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/50 ${
                            formData.depositType === 'percentage' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                          }">
                            <input
                              type="radio"
                              checked={formData.depositType === 'percentage'}
                              onChange={() => handleInputChange('depositType', 'percentage')}
                              className="sr-only"
                            />
                            <div className="flex items-center justify-center w-5 h-5 border-2 rounded-full mr-3 transition-all duration-200 ${
                              formData.depositType === 'percentage' ? 'border-blue-500' : 'border-gray-300'
                            }">
                              {formData.depositType === 'percentage' && (
                                <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
                              )}
                            </div>
                            <span className="font-medium text-gray-900">Porcentaje del precio</span>
                          </label>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {formData.depositType === 'fixed' ? 'Monto de la seña' : 'Porcentaje de la seña'}
                        </label>
                        <div className="relative">
                          {formData.depositType === 'fixed' && (
                            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                          )}
                                                      <input
                              type="number"
                              value={formData.depositAmount}
                              onChange={(e) => handleNumberInput('depositAmount', e.target.value)}
                              className={`w-full ${formData.depositType === 'fixed' ? 'pl-8' : ''} pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                errors.depositAmount ? 'border-red-500' : 'border-gray-300'
                              }`}
                              min="0"
                              step={formData.depositType === 'fixed' ? '0.01' : '1'}
                              placeholder={formData.depositType === 'fixed' ? '0.00' : '0'}
                            />
                          {formData.depositType === 'percentage' && (
                            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">%</span>
                          )}
                        </div>
                        {errors.depositAmount && (
                          <p className="text-red-500 text-sm mt-1">{errors.depositAmount}</p>
                        )}
                        {formData.requiresDeposit && formData.price > 0 && (
                          <p className="text-sm text-gray-600 mt-1">
                            Seña: ${depositAmount.toFixed(2)} 
                            {formData.depositType === 'percentage' && ` (${formData.depositAmount}% del precio)`}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Payment Methods - Only show if deposit is enabled */}
                {formData.requiresDeposit && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Medios de pago aceptados para seña *
                    </label>
                    <div className="space-y-3">
                      {paymentMethods.map(method => (
                        <label key={method.id} className="relative flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/50 ${
                          formData.acceptedPaymentMethods.includes(method.id) ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                        }">
                          <input
                            type="checkbox"
                            checked={formData.acceptedPaymentMethods.includes(method.id)}
                            onChange={() => handlePaymentMethodToggle(method.id)}
                            className="sr-only"
                          />
                          <div className="flex items-center justify-center w-5 h-5 border-2 rounded mr-3 transition-all duration-200 ${
                            formData.acceptedPaymentMethods.includes(method.id) ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                          }">
                            {formData.acceptedPaymentMethods.includes(method.id) && (
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                          <span className="text-lg mr-3">{method.icon}</span>
                          <span className="font-medium text-gray-900">{method.name}</span>
                        </label>
                      ))}
                    </div>
                    {errors.acceptedPaymentMethods && (
                      <p className="text-red-500 text-sm mt-1">{errors.acceptedPaymentMethods}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/admin"
            className="flex-1 px-8 py-4 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-center"
          >
            ← Volver atrás
          </Link>
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className={`flex-1 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform ${
              !isLoading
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
                Creando servicio...
              </div>
            ) : (
              'Crear servicio'
            )}
          </button>
        </div>

        {/* Floating Chat Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <button className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
} 