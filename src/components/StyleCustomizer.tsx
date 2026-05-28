'use client';

import { useState, useEffect } from 'react';
import { Template } from '@/plantillas/types';

interface StyleCustomizerProps {
  selectedTemplate: Template | null;
  onStyleChange: (templateId: string, styles: any) => void;
  onTemplateSelect?: (templateId: string) => void;
  customStyles?: any;
}

export default function StyleCustomizer({ selectedTemplate, onStyleChange, onTemplateSelect, customStyles: initialCustomStyles }: StyleCustomizerProps) {
  const [activeTab, setActiveTab] = useState('typography');
  const [customStyles, setCustomStyles] = useState(initialCustomStyles || {
    titleFont: 'Playfair',
    subtitleFont: 'Poppins',
    titleColor: '#000000',
    backgroundColor: '#ffffff',
    backgroundType: 'gradient',
    gradientDirection: 'from-bottom',
    gradientColors: ['#fce7f3', '#e9d5ff'],
    buttonStyle: 'solid-shadow',
    buttonColor: '#ffffff',
    textColor: '#be185d',
    shadowColor: '#be185d',
    shadowType: 'solid'
  });

  // Sincronizar estilos cuando cambien desde el componente padre
  useEffect(() => {
    if (initialCustomStyles) {
      setCustomStyles(initialCustomStyles);
    }
  }, [initialCustomStyles]);

  const fonts = [
    'Playfair', 'PLAYFAIR SC', 'Abhaya Bold', 'CINZEL', 'Kapakana', 
    'Merienda One', 'Poppins', 'Raleway', 'Quattrocento', 'Merriweather',
    'Playfair Display', 'Inter', 'Roboto', 'Open Sans'
  ];

  const backgroundTypes = [
    { id: 'solid', name: 'Sólido' },
    { id: 'pattern', name: 'Patrón' },
    { id: 'gradient', name: 'Gradiente' }
  ];

  const gradientDirections = [
    { id: 'from-top', name: 'Desde arriba', preview: 'linear-gradient(to bottom, #fce7f3, #e9d5ff)' },
    { id: 'from-bottom', name: 'Desde abajo', preview: 'linear-gradient(to top, #fce7f3, #e9d5ff)' },
    { id: 'radial', name: 'Radial', preview: 'radial-gradient(circle, #fce7f3, #e9d5ff)' }
  ];

  const buttonStyles = [
    { id: 'solid', name: 'Sólidos' },
    { id: 'outline', name: 'Contornos' },
    { id: 'solid-shadow', name: 'Sombra sólida' },
    { id: 'soft-shadow', name: 'Sombra suave' }
  ];

  const handleStyleChange = (key: string, value: string | string[]) => {
    const newStyles = { ...customStyles, [key]: value };
    setCustomStyles(newStyles);
    if (selectedTemplate) {
      onStyleChange(selectedTemplate.id, newStyles);
    }
  };

  const renderMobilePreview = () => {
    const getBackgroundStyle = () => {
      if (customStyles.backgroundType === 'gradient') {
        const direction = customStyles.gradientDirection;
        if (direction === 'from-top') {
          return `linear-gradient(to bottom, ${customStyles.gradientColors[0]}, ${customStyles.gradientColors[1]})`;
        } else if (direction === 'from-bottom') {
          return `linear-gradient(to top, ${customStyles.gradientColors[0]}, ${customStyles.gradientColors[1]})`;
        } else {
          return `radial-gradient(circle, ${customStyles.gradientColors[0]}, ${customStyles.gradientColors[1]})`;
        }
      }
      return customStyles.backgroundColor;
    };

    return (
      <div className="w-64 h-96 mx-auto bg-white rounded-3xl p-2 shadow-xl">
        <div 
          className="w-full h-full rounded-2xl relative overflow-hidden"
          style={{ background: getBackgroundStyle() }}
        >
          {/* Profile Image */}
          <div className="flex justify-center pt-6 pb-4">
            <div className="w-16 h-16 rounded-full bg-pink-200 flex items-center justify-center">
              <span className="text-2xl">👤</span>
            </div>
          </div>

          {/* Name and Subtitle */}
          <div className="text-center px-4 mb-6">
            <h1 
              className="text-lg font-bold mb-1"
              style={{ 
                fontFamily: customStyles.titleFont,
                color: customStyles.titleColor
              }}
            >
              mistic
            </h1>
            <p 
              className="text-sm opacity-80"
              style={{ 
                fontFamily: customStyles.subtitleFont,
                color: customStyles.titleColor
              }}
            >
              sfd
            </p>
          </div>

          {/* Buttons */}
          <div className="px-4 space-y-3 mb-6">
            {['Reservar un turno', 'Ver todos los servicios', 'Agenda'].map((text, index) => (
              <div
                key={index}
                className={`w-full py-2.5 px-3 text-center font-semibold text-xs rounded-xl transition-all duration-300 ${
                  customStyles.buttonStyle === 'solid-shadow' ? 'shadow-md' : ''
                }`}
                style={{
                  backgroundColor: customStyles.buttonColor,
                  color: customStyles.textColor,
                  fontFamily: customStyles.subtitleFont,
                  boxShadow: customStyles.buttonStyle === 'solid-shadow' 
                    ? `4px 4px 0px ${customStyles.shadowColor}` 
                    : customStyles.buttonStyle === 'soft-shadow'
                    ? '0 2px 8px rgba(0,0,0,0.1)'
                    : 'none',
                  border: customStyles.buttonStyle === 'outline' 
                    ? `2px solid ${customStyles.textColor}` 
                    : 'none'
                }}
              >
                {text}
              </div>
            ))}
          </div>

          {/* Location */}
          <div className="px-4 mb-6">
            <div className="text-center">
              <span className="text-sm" style={{ color: customStyles.titleColor }}>
                📍 Ver ubicación
              </span>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            <div className="flex space-x-3">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <span className="text-gray-600 text-sm">←</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center">
                <span className="text-white text-sm">🏠</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-sm">💬</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!selectedTemplate) {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Selecciona una plantilla para personalizar
          </h2>
          <p className="text-gray-600 mb-6">
            Elige una plantilla de la sección "Plantillas" para comenzar a personalizar sus estilos
          </p>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full">
            <span className="text-2xl">🎨</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full">
      {/* Left Panel - Customization Options */}
      <div className="w-full lg:w-1/2 space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Personalizá tu plantilla
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            {selectedTemplate.name}
          </p>
          {onTemplateSelect && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cambiar plantilla
              </label>
              <select 
                value={selectedTemplate.id}
                onChange={(e) => onTemplateSelect(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="tarjeta-profesional">Gris Gradiente</option>
                <option value="rosa-glamour">Rosa Femenino</option>
                <option value="negro-premium">Negro Premium</option>
                <option value="azul-serenidad">Azul Cielo</option>
                <option value="neon-cyber">Neon Cyber</option>
                <option value="beige-minimal">Beige Minimal</option>
                <option value="verde-natural">Verde Bosque</option>
                <option value="violeta-creativo">Violeta Místico</option>
                <option value="coral-tropical">Coral Tropical</option>
                <option value="fitness-energia">Fitness Energía</option>
              </select>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('typography')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'typography'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Tipografía
          </button>
          <button
            onClick={() => setActiveTab('colors')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'colors'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Colores
          </button>
          <button
            onClick={() => setActiveTab('buttons')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'buttons'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Botones
          </button>
        </div>

        {/* Content */}
        <div className="space-y-6 max-h-96 overflow-y-auto">
          {activeTab === 'typography' && (
            <div className="space-y-6">
              {/* Title Typography */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Tipografía Título
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {fonts.slice(0, 10).map((font) => (
                    <button
                      key={font}
                      onClick={() => handleStyleChange('titleFont', font)}
                      className={`p-3 text-sm border rounded-lg transition-all ${
                        customStyles.titleFont === font
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                      style={{ fontFamily: font }}
                    >
                      {font}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subtitle Typography */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Tipografía Subtítulo y Botones
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {fonts.slice(10, 15).map((font) => (
                    <button
                      key={font}
                      onClick={() => handleStyleChange('subtitleFont', font)}
                      className={`p-3 text-sm border rounded-lg transition-all ${
                        customStyles.subtitleFont === font
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                      style={{ fontFamily: font }}
                    >
                      {font}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'colors' && (
            <div className="space-y-6">
              {/* Title Color */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Títulos
                </h3>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">Color</span>
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-8 h-8 rounded-full border-2 border-gray-200 cursor-pointer"
                      style={{ backgroundColor: customStyles.titleColor }}
                      onClick={() => {
                        const color = prompt('Ingresa el color (hex):', customStyles.titleColor);
                        if (color) handleStyleChange('titleColor', color);
                      }}
                    />
                    <span className="text-xs text-gray-500">▼</span>
                  </div>
                </div>
              </div>

              {/* Background */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Fondo
                </h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    {backgroundTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => handleStyleChange('backgroundType', type.id)}
                        className={`p-3 text-sm border rounded-lg transition-all ${
                          customStyles.backgroundType === type.id
                            ? 'border-blue-500 bg-blue-50 text-blue-700'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        {type.name}
                      </button>
                    ))}
                  </div>
                  
                  {customStyles.backgroundType === 'gradient' && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 gap-2">
                        {gradientDirections.map((direction) => (
                          <button
                            key={direction.id}
                            onClick={() => handleStyleChange('gradientDirection', direction.id)}
                            className={`p-3 text-sm border rounded-lg transition-all flex items-center space-x-3 ${
                              customStyles.gradientDirection === direction.id
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-200 bg-white hover:border-gray-300'
                            }`}
                          >
                            <div 
                              className="w-8 h-8 rounded border"
                              style={{ background: direction.preview }}
                            />
                            <span>{direction.name}</span>
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-sm text-gray-600">Colores</span>
                        <div className="flex items-center space-x-2">
                          <div
                            className="w-8 h-8 rounded-full border-2 border-gray-200 cursor-pointer"
                            style={{ backgroundColor: customStyles.gradientColors[0] }}
                            onClick={() => {
                              const color = prompt('Color 1 (hex):', customStyles.gradientColors[0]);
                              if (color) {
                                const newColors = [...customStyles.gradientColors];
                                newColors[0] = color;
                                handleStyleChange('gradientColors', newColors);
                              }
                            }}
                          />
                          <div
                            className="w-8 h-8 rounded-full border-2 border-gray-200 cursor-pointer"
                            style={{ backgroundColor: customStyles.gradientColors[1] }}
                            onClick={() => {
                              const color = prompt('Color 2 (hex):', customStyles.gradientColors[1]);
                              if (color) {
                                const newColors = [...customStyles.gradientColors];
                                newColors[1] = color;
                                handleStyleChange('gradientColors', newColors);
                              }
                            }}
                          />
                          <span className="text-xs text-gray-500">▼</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'buttons' && (
            <div className="space-y-6">
              {/* Button Styles */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Botones
                </h3>
                <div className="space-y-4">
                  {buttonStyles.map((style) => (
                    <div key={style.id}>
                      <h4 className="text-sm font-medium text-gray-700 mb-2">
                        {style.name}
                      </h4>
                      <div className="flex space-x-2">
                        <div className={`p-2 border rounded ${
                          customStyles.buttonStyle === style.id ? 'bg-blue-50 border-blue-500' : 'bg-white border-gray-300'
                        }`}>
                          <div className="w-16 h-8 rounded"></div>
                        </div>
                        <div className={`p-2 border rounded ${
                          customStyles.buttonStyle === style.id ? 'bg-blue-50 border-blue-500' : 'bg-white border-gray-300'
                        }`}>
                          <div className="w-16 h-8 rounded-lg"></div>
                        </div>
                        <div className={`p-2 border rounded ${
                          customStyles.buttonStyle === style.id ? 'bg-blue-50 border-blue-500' : 'bg-white border-gray-300'
                        }`}>
                          <div className="w-20 h-8 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Button Colors */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">Color de botón</span>
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-8 h-8 rounded-full border-2 border-gray-200 cursor-pointer"
                      style={{ backgroundColor: customStyles.buttonColor }}
                      onClick={() => {
                        const color = prompt('Ingresa el color (hex):', customStyles.buttonColor);
                        if (color) handleStyleChange('buttonColor', color);
                      }}
                    />
                    <span className="text-xs text-gray-500">▼</span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">Color de texto</span>
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-8 h-8 rounded-full border-2 border-gray-200 cursor-pointer"
                      style={{ backgroundColor: customStyles.textColor }}
                      onClick={() => {
                        const color = prompt('Ingresa el color (hex):', customStyles.textColor);
                        if (color) handleStyleChange('textColor', color);
                      }}
                    />
                    <span className="text-xs text-gray-500">▼</span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">Color de sombra</span>
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-8 h-8 rounded-full border-2 border-gray-200 cursor-pointer"
                      style={{ backgroundColor: customStyles.shadowColor }}
                      onClick={() => {
                        const color = prompt('Ingresa el color (hex):', customStyles.shadowColor);
                        if (color) handleStyleChange('shadowColor', color);
                      }}
                    />
                    <span className="text-xs text-gray-500">▼</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Panel - Preview */}
      <div className="w-full lg:w-1/2">
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          {/* Preview Tabs */}
          <div className="flex border-b border-gray-200 mb-6">
            <button className="px-4 py-2 text-sm font-medium text-blue-600 border-b-2 border-blue-600">
              Vista previa celular
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700">
              Vista previa escritorio
            </button>
          </div>

          {/* Mobile Preview */}
          <div className="flex justify-center">
            {renderMobilePreview()}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4 mt-6">
            <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors">
              <span className="text-lg">👁️</span>
              <span className="text-sm">Ver mi página</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors">
              <span className="text-lg">📤</span>
              <span className="text-sm">Compartir</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 