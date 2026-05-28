'use client';

import { templates } from './templates';
import { Template } from './types';

interface TemplateSelectorProps {
  selectedTemplate: string;
  onTemplateSelect: (templateId: string) => void;
}

export default function TemplateSelector({ selectedTemplate, onTemplateSelect }: TemplateSelectorProps) {
  const filteredTemplates = templates;

  // Datos de ejemplo para cada plantilla
  const templateData = {
    'tarjeta-profesional': {
      name: 'Glow Beauty',
      subtitle: 'Estetica y Belleza',
      image: '/lashes.jpg',
      buttons: ['Servicios', 'Agenda', '📍 Ver ubicación']
    },
    'rosa-glamour': {
      name: 'Clara Méndez',
      subtitle: 'Manicurista Profesional',
      image: '/uñaslila.jpg',
      buttons: ['Servicios', 'Agenda', '📍 Ver ubicación']
    },
    'negro-premium': {
      name: 'Alejandro Gómez',
      subtitle: 'Barbería',
      image: '/barber.jpg',
      buttons: ['Reservar cita', 'Servicios', 'Dirección']
    },
            'azul-serenidad': {
          name: 'Mia Makeup',
          subtitle: 'Maquilladora Profesional',
          image: '/maquilladora.jpg',
          buttons: ['Reservar cita', 'Servicios', '📍 Ver ubicación']
        },
    'neon-cyber': {
      name: 'CodeMaster',
      subtitle: 'Full Stack Developer',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      buttons: ['Portfolio', 'Servicios', 'Contacto']
    },
    'beige-minimal': {
      name: 'Dra. Laura Smith',
      subtitle: 'Médica General',
      image: '/doctora.jpg',
      buttons: ['Reservar cita', 'Servicios', '📍 Ubicación']
    },
    'verde-natural': {
      name: 'Laura Méndez',
      subtitle: 'TERAPEUTA HOLÍSTICA',
      image: '/tarot.jpg',
      buttons: ['Servicios', 'Agenda', '📍 Ver ubicación']
    },
    'violeta-creativo': {
      name: 'Estudio Jurídico',
      subtitle: 'Abogados & Asociados',
      image: '/abo.jpg',
      buttons: ['Servicios Legales', 'Consultas', '📍 Ubicación']
    },
            'coral-tropical': {
          name: 'PetCare',
          subtitle: 'Clínica Veterinaria',
          image: '/vete.jpg',
          buttons: ['Citas', 'Servicios', '🐾 Ver ubicación']
        },
        'fitness-energia': {
          name: 'PowerFit',
          subtitle: 'Entrenador Personal',
          image: '/fit',
          buttons: ['Reservar clase', 'Programas', '💪 Ver horarios']
        }
  };

  const renderTemplatePreview = (template: Template) => {
    const isSelected = selectedTemplate === template.id;
    const data = templateData[template.id as keyof typeof templateData];
    
    return (
      <div
        key={template.id}
        onClick={() => onTemplateSelect(template.id)}
        className={`relative cursor-pointer transition-all duration-500 transform hover:scale-105 ${
          isSelected ? 'ring-4 ring-purple-500 ring-offset-4' : 'hover:shadow-2xl'
        }`}
      >
        {/* Selection Indicator */}
        {isSelected && (
          <div className="absolute -top-3 -right-3 z-20 w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-lg font-bold shadow-lg animate-pulse">
            ✓
          </div>
        )}

        {/* Mobile Preview Container */}
        <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2.5rem] shadow-2xl border-4 border-slate-600 overflow-hidden max-w-[200px] lg:max-w-[220px] mx-auto">
          {/* Phone Frame */}
          <div className="w-full h-[380px] lg:h-[420px] relative">
            {/* Status Bar */}
            <div className="absolute top-0 left-0 right-0 h-8 bg-black flex items-center justify-between px-4 text-white text-xs font-mono z-10">
              <span>9:41</span>
              <div className="flex items-center space-x-1">
                <span>5G</span>
                <div className="w-6 h-2 bg-white rounded-sm flex items-center">
                  <div className="w-4 h-1 bg-green-400 rounded-sm ml-0.5"></div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div 
              className="absolute top-8 left-0 right-0 bottom-0 p-3 lg:p-4 flex flex-col"
              style={{
                background: template.id === 'negro-premium' 
                  ? '#000000'
                  : template.id === 'azul-serenidad'
                  ? 'linear-gradient(180deg, #e9d5ff 0%, #a855f7 100%)'
                  : template.id === 'beige-minimal'
                  ? '#f8f7ff'
                  : template.id === 'rosa-glamour'
                  ? '#a855f7'
                  : template.id === 'tarjeta-profesional'
                  ? 'linear-gradient(180deg, #fce7f3 0%, #e9d5ff 100%)'
                  : template.id === 'verde-natural'
                  ? 'linear-gradient(180deg, #d1fae5 0%, #065f46 100%)'
                  : template.id === 'neon-cyber'
                  ? 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)'
                  : template.id === 'violeta-creativo'
                  ? '#f8fafc'
                  : template.id === 'coral-tropical'
                  ? 'linear-gradient(180deg, #dbeafe 0%, #ffffff 100%)'
                  : template.id === 'fitness-energia'
                  ? 'linear-gradient(135deg, #dc2626 0%, #ef4444 50%, #fca5a5 100%)'
                  : template.features.hasGradient 
                  ? `linear-gradient(135deg, ${template.colors.background}, ${template.colors.secondary}30)`
                  : template.colors.background,
                fontFamily: template.id === 'tarjeta-profesional' ? 'system-ui, -apple-system' :
                          template.id === 'rosa-glamour' ? 'Georgia, serif' :
                          template.id === 'negro-premium' ? 'Georgia, serif' :
                          template.id === 'azul-serenidad' ? 'Inter, sans-serif' :
                          template.id === 'neon-cyber' ? 'Courier New, monospace' :
                          template.id === 'beige-minimal' ? 'Helvetica Neue, sans-serif' :
                          template.id === 'verde-natural' ? 'Poppins, sans-serif' :
                          template.id === 'violeta-creativo' ? 'Times New Roman, serif' :
                          template.id === 'fitness-energia' ? 'Arial Black, sans-serif' :
                          'Roboto, sans-serif'
              }}
            >
              {/* Header Section */}
              <div className="text-center flex-shrink-0 mb-4">
                {/* Profile Image */}
                <div className="flex justify-center mb-3">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full overflow-hidden shadow-xl transition-all duration-300 hover:scale-110"
                       style={{ 
                         border: template.id === 'azul-serenidad' ? 'none' : template.id === 'tarjeta-profesional' ? '4px solid #be185d' : template.id === 'violeta-creativo' ? 'none' : template.id === 'negro-premium' ? 'none' : template.id === 'rosa-glamour' ? 'none' : `4px solid ${template.colors.accent}`
                       }}>
                    <img 
                      src={data?.image || '/lashista.jpg'} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Business Info */}
                <h1 
                  className="text-base lg:text-lg font-bold mb-1 tracking-tight"
                  style={{ color: template.id === 'negro-premium' ? '#ffffff' : template.id === 'azul-serenidad' ? '#581c87' : template.id === 'beige-minimal' ? '#374151' : template.id === 'rosa-glamour' ? '#ffffff' : template.id === 'tarjeta-profesional' ? '#1f2937' : template.id === 'verde-natural' ? '#ffffff' : template.id === 'neon-cyber' ? '#00ff88' : template.id === 'violeta-creativo' ? '#1f2937' : template.id === 'coral-tropical' ? '#1e40af' : template.id === 'fitness-energia' ? '#ffffff' : template.colors.primary }}
                >
                  {data?.name || template.name.split(' ')[0]}
                </h1>
                <p 
                  className="text-xs font-medium opacity-80"
                  style={{ color: template.id === 'negro-premium' ? '#ffffff' : template.id === 'azul-serenidad' ? '#a855f7' : template.id === 'beige-minimal' ? '#6b7280' : template.id === 'rosa-glamour' ? '#ffffff' : template.id === 'tarjeta-profesional' ? '#1f2937' : template.id === 'verde-natural' ? '#ffffff' : template.id === 'neon-cyber' ? '#00d4ff' : template.id === 'violeta-creativo' ? '#374151' : template.id === 'coral-tropical' ? '#1e40af' : template.id === 'fitness-energia' ? '#fca5a5' : template.colors.secondary }}
                >
                  {data?.subtitle || template.category.charAt(0).toUpperCase() + template.category.slice(1)}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex-1 flex flex-col justify-center space-y-2 mb-7">
                {(data?.buttons || ['Servicios', 'Agenda', 'Contacto']).map((button, index) => {
                  // Diferentes formas para cada botón según la plantilla
                  const getButtonStyle = () => {
                    if (template.id === 'tarjeta-profesional') return 'rounded-xl';
                    if (template.id === 'rosa-glamour') return index % 2 === 0 ? 'rounded-full' : 'rounded-2xl';
                    if (template.id === 'negro-premium') return 'rounded-2xl';
                    if (template.id === 'azul-serenidad') return 'rounded-3xl';
                    if (template.id === 'neon-cyber') return index === 1 ? 'rounded-none' : 'rounded-xl';
                    if (template.id === 'beige-minimal') return 'rounded-2xl';
                    if (template.id === 'verde-natural') return index % 2 === 0 ? 'rounded-xl' : 'rounded-full';
                    if (template.id === 'violeta-creativo') return 'rounded-none';
                    if (template.id === 'fitness-energia') return 'rounded-xl';
                    return 'rounded-lg';
                  };

                  return (
                    <div 
                      key={button}
                      className={`w-full py-2.5 px-3 text-center font-semibold text-xs transition-all duration-300 hover:scale-105 ${getButtonStyle()} ${
                        template.features.hasShadows ? 'shadow-md hover:shadow-lg' : 'hover:shadow-sm'
                      }`}
                      style={{ 
                        backgroundColor: template.id === 'negro-premium' 
                          ? 'rgba(55, 65, 81, 0.9)' 
                          : template.id === 'azul-serenidad'
                          ? '#581c87'
                          : template.id === 'beige-minimal'
                          ? '#ffffff'
                          : template.id === 'rosa-glamour'
                          ? 'rgba(255, 255, 255, 0.8)'
                          : template.id === 'tarjeta-profesional'
                          ? '#ffffff'
                          : template.id === 'verde-natural'
                          ? '#fed7aa'
                          : template.id === 'neon-cyber'
                          ? 'rgba(0, 255, 136, 0.1)'
                          : template.id === 'violeta-creativo'
                          ? '#374151'
                          : template.id === 'coral-tropical'
                          ? '#ffffff'
                          : template.id === 'fitness-energia'
                          ? '#ffffff'
                          : template.layout.cardStyle === 'glassmorphism' 
                          ? 'rgba(255,255,255,0.15)' 
                          : 'rgba(255,255,255,0.9)',
                        color: template.id === 'negro-premium' ? '#ffffff' : template.id === 'azul-serenidad' ? '#ffffff' : template.id === 'beige-minimal' ? '#374151' : template.id === 'rosa-glamour' ? '#581c87' : template.id === 'tarjeta-profesional' ? '#be185d' : template.id === 'verde-natural' ? '#065f46' : template.id === 'neon-cyber' ? '#00ff88' : template.id === 'violeta-creativo' ? '#ffffff' : template.id === 'coral-tropical' ? '#1e40af' : template.id === 'fitness-energia' ? '#dc2626' : template.colors.primary,
                        backdropFilter: template.layout.cardStyle === 'glassmorphism' || template.id === 'neon-cyber' ? 'blur(10px)' : 'none',
                        border: template.id === 'negro-premium' ? 'none' : template.id === 'neon-cyber' ? '1px solid rgba(0, 255, 136, 0.3)' : `1px solid ${template.colors.accent}20`,
                        boxShadow: template.id === 'tarjeta-profesional' ? '4px 4px 0px #be185d' : 'none'
                      }}
                    >
                      {button}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Navigation */}
              <div className="flex-shrink-0">
                <div className="flex justify-center items-center space-x-3 mb-1">
                  <div 
                    className={`rounded-full flex items-center justify-center text-xs shadow-md transition-all duration-300 hover:scale-110 ${
                      template.id === 'tarjeta-profesional' ? 'w-6 h-6' : 'w-8 h-8'
                    }`}
                    style={{ 
                      backgroundColor: template.id === 'negro-premium' ? 'transparent' : template.id === 'azul-serenidad' ? '#581c87' : template.id === 'beige-minimal' ? '#ffffff' : template.id === 'rosa-glamour' ? '#581c87' : template.id === 'tarjeta-profesional' ? '#ffffff' : template.id === 'verde-natural' ? '#065f46' : template.id === 'neon-cyber' ? 'rgba(0, 255, 136, 0.2)' : template.id === 'violeta-creativo' ? '#374151' : template.id === 'coral-tropical' ? '#dbeafe' : template.id === 'fitness-energia' ? '#ffffff' : 'rgba(255,255,255,0.8)',
                      color: template.id === 'negro-premium' ? '#ffffff' : template.id === 'azul-serenidad' ? '#ffffff' : template.id === 'beige-minimal' ? '#374151' : template.id === 'rosa-glamour' ? '#ffffff' : template.id === 'tarjeta-profesional' ? '#be185d' : template.id === 'verde-natural' ? '#ffffff' : template.id === 'neon-cyber' ? '#00ff88' : template.id === 'violeta-creativo' ? '#ffffff' : template.id === 'coral-tropical' ? '#1e40af' : template.id === 'fitness-energia' ? '#dc2626' : template.colors.primary,
                      border: template.id === 'negro-premium' ? '1px solid #ffffff' : template.id === 'tarjeta-profesional' ? '1px solid #be185d' : template.id === 'neon-cyber' ? '1px solid rgba(0, 255, 136, 0.5)' : 'none'
                    }}
                  >
                    ←
                  </div>
                  <div 
                    className={`rounded-full flex items-center justify-center text-xs shadow-md transition-all duration-300 hover:scale-110 ${
                      template.id === 'tarjeta-profesional' ? 'w-10 h-10' : 'w-8 h-8'
                    }`}
                    style={{ 
                      backgroundColor: template.id === 'negro-premium' ? 'transparent' : template.id === 'azul-serenidad' ? '#581c87' : template.id === 'beige-minimal' ? '#ffffff' : template.id === 'rosa-glamour' ? '#581c87' : template.id === 'tarjeta-profesional' ? '#be185d' : template.id === 'verde-natural' ? '#065f46' : template.id === 'neon-cyber' ? 'rgba(0, 255, 136, 0.2)' : template.id === 'violeta-creativo' ? '#374151' : template.id === 'coral-tropical' ? '#dbeafe' : template.id === 'fitness-energia' ? '#dc2626' : 'rgba(255,255,255,0.8)',
                      color: template.id === 'negro-premium' ? '#ffffff' : template.id === 'azul-serenidad' ? '#ffffff' : template.id === 'beige-minimal' ? '#374151' : template.id === 'rosa-glamour' ? '#ffffff' : template.id === 'tarjeta-profesional' ? '#ffffff' : template.id === 'verde-natural' ? '#ffffff' : template.id === 'neon-cyber' ? '#00ff88' : template.id === 'violeta-creativo' ? '#ffffff' : template.id === 'coral-tropical' ? '#1e40af' : template.id === 'fitness-energia' ? '#ffffff' : template.colors.primary,
                      border: template.id === 'negro-premium' ? '1px solid #ffffff' : template.id === 'neon-cyber' ? '1px solid rgba(0, 255, 136, 0.5)' : 'none'
                    }}
                  >
                    🏠
                  </div>
                  <div 
                    className={`rounded-full flex items-center justify-center text-xs shadow-md transition-all duration-300 hover:scale-110 ${
                      template.id === 'tarjeta-profesional' ? 'w-6 h-6' : 'w-8 h-8'
                    }`}
                    style={{ 
                      backgroundColor: template.id === 'negro-premium' ? 'transparent' : template.id === 'azul-serenidad' ? '#581c87' : template.id === 'beige-minimal' ? '#ffffff' : template.id === 'rosa-glamour' ? '#581c87' : template.id === 'tarjeta-profesional' ? '#ffffff' : template.id === 'verde-natural' ? '#065f46' : template.id === 'neon-cyber' ? 'rgba(0, 255, 136, 0.2)' : template.id === 'violeta-creativo' ? '#374151' : template.id === 'coral-tropical' ? '#25d366' : template.id === 'fitness-energia' ? '#ffffff' : 'rgba(255,255,255,0.8)',
                      color: template.id === 'negro-premium' ? '#ffffff' : template.id === 'azul-serenidad' ? '#ffffff' : template.id === 'beige-minimal' ? '#374151' : template.id === 'rosa-glamour' ? '#ffffff' : template.id === 'tarjeta-profesional' ? '#be185d' : template.id === 'verde-natural' ? '#ffffff' : template.id === 'neon-cyber' ? '#00ff88' : template.id === 'violeta-creativo' ? '#92400e' : template.id === 'coral-tropical' ? '#ffffff' : template.id === 'fitness-energia' ? '#dc2626' : template.colors.primary,
                      border: template.id === 'negro-premium' ? '1px solid #ffffff' : template.id === 'tarjeta-profesional' ? '1px solid #be185d' : template.id === 'neon-cyber' ? '1px solid rgba(0, 255, 136, 0.5)' : 'none'
                    }}
                  >
                    {template.id === 'verde-natural' ? '💬' : template.id === 'neon-cyber' ? '💻' : template.id === 'violeta-creativo' ? '⚖️' : template.id === 'coral-tropical' ? '💬' : template.id === 'fitness-energia' ? '💪' : '→'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Template Info */}
        <div className="mt-6 text-center">
          <h4 className="font-bold text-gray-900 text-lg mb-2">{template.name}</h4>
          <p className="text-gray-600 text-sm leading-relaxed">{template.description}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full">
      {/* Templates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
        {filteredTemplates.map(renderTemplatePreview)}
      </div>
    </div>
  );
}