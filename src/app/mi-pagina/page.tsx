'use client';

import { useState, useEffect } from 'react';
import AdminNavbar from '@/components/AdminNavbar';
import Sidebar from '@/components/Sidebar';
import TemplateSelector from '@/plantillas/TemplateSelector';
import StyleCustomizer from '@/components/StyleCustomizer';
import { templates } from '@/plantillas/templates';

interface PageLink {
  id: string;
  name: string;
  visible: boolean;
  isCustom: boolean;
  customName?: string;
  customUrl?: string;
}

interface SocialMedia {
  id: string;
  name: string;
  icon: string;
  url: string;
  visible: boolean;
}

interface PageData {
  header: {
    title: string;
    subtitle: string;
    logo: string | null;
    coverImage: string | null;
  };
  links: PageLink[];
  contact: {
    whatsapp: string;
  };
  moreInfo: {
    description: string;
    trainingImage: string | null;
    experience: string;
  };
  socialMedia: SocialMedia[];
}

export default function MiPaginaPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [activeTab, setActiveTab] = useState('header');
  const [isMobile, setIsMobile] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]?.id || '');
  const [activeSection, setActiveSection] = useState('contenido');
  const [customStyles, setCustomStyles] = useState({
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

  // Detectar si es móvil
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Estado inicial de la página
  const [pageData, setPageData] = useState<PageData>({
    header: {
      title: 'Mi Negocio de Belleza',
      subtitle: 'Servicios profesionales de belleza y bienestar',
      logo: null,
      coverImage: null,
    },
    links: [
      { id: 'agenda', name: 'Agenda', visible: true, isCustom: false },
      { id: 'servicios', name: 'Ver todos los servicios', visible: true, isCustom: false },
      { id: 'ubicacion', name: 'Ver ubicación', visible: true, isCustom: false },
      { id: 'reservar', name: 'Reservar un turno', visible: false, isCustom: false },
      { id: 'capacitaciones', name: 'Próximas capacitaciones', visible: false, isCustom: false },
      { id: 'descargables', name: 'Descargables', visible: false, isCustom: false },
      { id: 'planes', name: 'Planes mensuales', visible: false, isCustom: false },
      { id: 'mas-info', name: 'Más información', visible: false, isCustom: false },
    ],
    contact: {
      whatsapp: '+54 11 1234-5678',
    },
    moreInfo: {
      description: 'Somos especialistas en belleza y bienestar con más de 5 años de experiencia. Ofrecemos servicios personalizados para cada cliente.',
      trainingImage: null,
      experience: '• Masajista profesional certificada\n• Especialista en tratamientos faciales\n• Instructora de yoga y meditación\n• Más de 500 clientes satisfechos',
    },
    socialMedia: [
      { id: 'instagram', name: 'Instagram', icon: '📷', url: 'https://instagram.com/minegocio', visible: true },
      { id: 'facebook', name: 'Facebook', icon: '📘', url: 'https://facebook.com/minegocio', visible: true },
      { id: 'whatsapp', name: 'WhatsApp', icon: '💬', url: 'https://wa.me/541112345678', visible: true },
      { id: 'tiktok', name: 'TikTok', icon: '🎵', url: 'https://tiktok.com/@minegocio', visible: false },
      { id: 'youtube', name: 'YouTube', icon: '📺', url: 'https://youtube.com/minegocio', visible: false },
    ],
  });

  const [newCustomLink, setNewCustomLink] = useState({ name: '', url: '' });

  // Datos de ejemplo para cada plantilla (igual que en TemplateSelector)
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

  // Función para renderizar la vista previa de la plantilla seleccionada
  const renderTemplatePreview = () => {
    const selectedTemplateData = templates.find(t => t.id === selectedTemplate);
    if (!selectedTemplateData) return null;

    const isModernTemplate = selectedTemplate === 'moderno-minimalista';
    const data = templateData[selectedTemplate as keyof typeof templateData];
    
    // Usar estilos personalizados si estamos en la sección de estilos
    const useCustomStyles = activeSection === 'estilos';

    return (
      <div 
        className="absolute top-8 left-0 right-0 bottom-0 p-4"
        style={{
          background: useCustomStyles && customStyles.backgroundType === 'gradient'
            ? customStyles.gradientDirection === 'from-top'
              ? `linear-gradient(to bottom, ${customStyles.gradientColors[0]}, ${customStyles.gradientColors[1]})`
              : customStyles.gradientDirection === 'from-bottom'
              ? `linear-gradient(to top, ${customStyles.gradientColors[0]}, ${customStyles.gradientColors[1]})`
              : `radial-gradient(circle, ${customStyles.gradientColors[0]}, ${customStyles.gradientColors[1]})`
            : useCustomStyles
            ? customStyles.backgroundColor
            : selectedTemplate === 'negro-premium' 
            ? '#000000'
            : selectedTemplate === 'azul-serenidad'
            ? 'linear-gradient(180deg, #e9d5ff 0%, #a855f7 100%)'
            : selectedTemplate === 'beige-minimal'
            ? '#f8f7ff'
            : selectedTemplate === 'rosa-glamour'
            ? '#a855f7'
            : selectedTemplate === 'tarjeta-profesional'
            ? 'linear-gradient(180deg, #fce7f3 0%, #e9d5ff 100%)'
            : selectedTemplate === 'verde-natural'
            ? 'linear-gradient(180deg, #d1fae5 0%, #065f46 100%)'
            : selectedTemplate === 'neon-cyber'
            ? 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)'
            : selectedTemplate === 'violeta-creativo'
            ? '#f8fafc'
            : selectedTemplate === 'coral-tropical'
            ? 'linear-gradient(180deg, #dbeafe 0%, #ffffff 100%)'
            : selectedTemplate === 'fitness-energia'
            ? 'linear-gradient(135deg, #dc2626 0%, #ef4444 50%, #fca5a5 100%)'
            : isModernTemplate 
            ? '#ffffff'
            : selectedTemplateData.features.hasGradient 
            ? `linear-gradient(135deg, ${selectedTemplateData.colors.primary}, ${selectedTemplateData.colors.secondary})`
            : selectedTemplateData.colors.background,
          fontFamily: selectedTemplate === 'tarjeta-profesional' ? 'system-ui, -apple-system' :
                    selectedTemplate === 'rosa-glamour' ? 'Georgia, serif' :
                    selectedTemplate === 'negro-premium' ? 'Georgia, serif' :
                    selectedTemplate === 'azul-serenidad' ? 'Inter, sans-serif' :
                    selectedTemplate === 'neon-cyber' ? 'Courier New, monospace' :
                    selectedTemplate === 'beige-minimal' ? 'Helvetica Neue, sans-serif' :
                    selectedTemplate === 'verde-natural' ? 'Poppins, sans-serif' :
                    selectedTemplate === 'violeta-creativo' ? 'Times New Roman, serif' :
                    selectedTemplate === 'fitness-energia' ? 'Arial Black, sans-serif' :
                    isModernTemplate ? 'var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif' : 'system-ui'
        }}
      >
        {/* Header con sitio y compartir - Solo para plantilla moderna */}
        {isModernTemplate && (
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-gray-900 text-sm font-medium">/misitca1</span>
              <span className="text-green-500">✓</span>
            </div>
            <button className="text-gray-900 text-sm font-medium hover:text-gray-600 transition-colors">
              compartir
            </button>
          </div>
        )}

        {/* Foto de perfil */}
        <div className="flex justify-center mb-4">
          <div 
            className="w-16 h-16 rounded-full border-4 flex items-center justify-center text-2xl shadow-lg overflow-hidden"
            style={{ 
              backgroundColor: selectedTemplate === 'azul-serenidad' ? 'transparent' : selectedTemplate === 'tarjeta-profesional' ? 'transparent' : selectedTemplate === 'violeta-creativo' ? 'transparent' : selectedTemplate === 'negro-premium' ? 'transparent' : selectedTemplate === 'rosa-glamour' ? 'transparent' : isModernTemplate ? '#f3f4f6' : selectedTemplateData.colors.accent + '20',
              borderColor: selectedTemplate === 'azul-serenidad' ? 'none' : selectedTemplate === 'tarjeta-profesional' ? '#be185d' : selectedTemplate === 'violeta-creativo' ? 'none' : selectedTemplate === 'negro-premium' ? 'none' : selectedTemplate === 'rosa-glamour' ? 'none' : isModernTemplate ? '#e5e7eb' : selectedTemplateData.colors.accent,
              color: selectedTemplate === 'negro-premium' ? '#ffffff' : selectedTemplate === 'azul-serenidad' ? '#581c87' : selectedTemplate === 'beige-minimal' ? '#374151' : selectedTemplate === 'rosa-glamour' ? '#ffffff' : selectedTemplate === 'tarjeta-profesional' ? '#1f2937' : selectedTemplate === 'verde-natural' ? '#ffffff' : selectedTemplate === 'neon-cyber' ? '#00ff88' : selectedTemplate === 'violeta-creativo' ? '#1f2937' : selectedTemplate === 'coral-tropical' ? '#1e40af' : selectedTemplate === 'fitness-energia' ? '#ffffff' : isModernTemplate ? '#6b7280' : selectedTemplateData.colors.primary
            }}
          >
            {selectedTemplate === 'azul-serenidad' || selectedTemplate === 'tarjeta-profesional' || selectedTemplate === 'violeta-creativo' || selectedTemplate === 'negro-premium' || selectedTemplate === 'rosa-glamour' || selectedTemplate === 'beige-minimal' || selectedTemplate === 'verde-natural' || selectedTemplate === 'coral-tropical' || selectedTemplate === 'fitness-energia' || selectedTemplate === 'neon-cyber' ? (
              <img 
                src={data?.image || '/lashista.jpg'} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            ) : (
              '👤'
            )}
          </div>
        </div>

        {/* Nombre del negocio */}
        <div className="text-center mb-6">
          <h3 
            className="font-bold text-lg mb-1"
            style={{ 
              color: useCustomStyles ? customStyles.titleColor : selectedTemplate === 'negro-premium' ? '#ffffff' : selectedTemplate === 'azul-serenidad' ? '#581c87' : selectedTemplate === 'beige-minimal' ? '#374151' : selectedTemplate === 'rosa-glamour' ? '#ffffff' : selectedTemplate === 'tarjeta-profesional' ? '#1f2937' : selectedTemplate === 'verde-natural' ? '#ffffff' : selectedTemplate === 'neon-cyber' ? '#00ff88' : selectedTemplate === 'violeta-creativo' ? '#1f2937' : selectedTemplate === 'coral-tropical' ? '#1e40af' : selectedTemplate === 'fitness-energia' ? '#ffffff' : isModernTemplate ? '#111827' : selectedTemplateData.colors.primary,
              fontFamily: useCustomStyles ? customStyles.titleFont : 'inherit'
            }}
          >
            {isModernTemplate ? 'mistic' : data?.name || selectedTemplateData.name.split(' ')[0]}
          </h3>
          <p 
            className="text-sm"
            style={{ 
              color: useCustomStyles ? customStyles.textColor : selectedTemplate === 'negro-premium' ? '#ffffff' : selectedTemplate === 'azul-serenidad' ? '#a855f7' : selectedTemplate === 'beige-minimal' ? '#6b7280' : selectedTemplate === 'rosa-glamour' ? '#ffffff' : selectedTemplate === 'tarjeta-profesional' ? '#1f2937' : selectedTemplate === 'verde-natural' ? '#ffffff' : selectedTemplate === 'neon-cyber' ? '#00d4ff' : selectedTemplate === 'violeta-creativo' ? '#374151' : selectedTemplate === 'coral-tropical' ? '#1e40af' : selectedTemplate === 'fitness-energia' ? '#fca5a5' : isModernTemplate ? '#4b5563' : selectedTemplateData.colors.secondary,
              fontFamily: useCustomStyles ? customStyles.subtitleFont : 'inherit'
            }}
          >
            {isModernTemplate ? 'sfd' : data?.subtitle || selectedTemplateData.category.charAt(0).toUpperCase() + selectedTemplateData.category.slice(1)}
          </p>
        </div>

        {/* Botones de acción */}
        <div className="space-y-3 mb-20">
          {(isModernTemplate 
            ? ['Reservar un turno', 'Ver todos servicios'] 
            : data?.buttons || ['Reservar un turno', 'Ver todos los servicios', 'Agenda', '📍 Ver ubicación']
          ).map((action: string, index: number) => {
            // Diferentes formas para cada botón según la plantilla
            const getButtonStyle = () => {
              if (selectedTemplate === 'tarjeta-profesional') return 'rounded-xl';
              if (selectedTemplate === 'rosa-glamour') return index % 2 === 0 ? 'rounded-full' : 'rounded-2xl';
              if (selectedTemplate === 'negro-premium') return 'rounded-2xl';
              if (selectedTemplate === 'azul-serenidad') return 'rounded-3xl';
              if (selectedTemplate === 'neon-cyber') return index === 1 ? 'rounded-none' : 'rounded-xl';
              if (selectedTemplate === 'beige-minimal') return 'rounded-2xl';
              if (selectedTemplate === 'verde-natural') return index % 2 === 0 ? 'rounded-xl' : 'rounded-full';
              if (selectedTemplate === 'violeta-creativo') return 'rounded-none';
              if (selectedTemplate === 'fitness-energia') return 'rounded-xl';
              return 'rounded-lg';
            };

            return (
              <div 
                key={index}
                className={`w-full h-12 text-center font-medium flex items-center justify-center text-sm ${getButtonStyle()} ${
                  selectedTemplateData.features.hasShadows ? 'shadow-md hover:shadow-lg' : 'hover:shadow-sm'
                }`}
                style={{ 
                  backgroundColor: useCustomStyles ? customStyles.buttonColor : selectedTemplate === 'negro-premium' 
                    ? 'rgba(55, 65, 81, 0.9)' 
                    : selectedTemplate === 'azul-serenidad'
                    ? '#581c87'
                    : selectedTemplate === 'beige-minimal'
                    ? '#ffffff'
                    : selectedTemplate === 'rosa-glamour'
                    ? 'rgba(255, 255, 255, 0.8)'
                    : selectedTemplate === 'tarjeta-profesional'
                    ? '#ffffff'
                    : selectedTemplate === 'verde-natural'
                    ? '#fed7aa'
                    : selectedTemplate === 'neon-cyber'
                    ? 'rgba(0, 255, 136, 0.1)'
                    : selectedTemplate === 'violeta-creativo'
                    ? '#374151'
                    : selectedTemplate === 'coral-tropical'
                    ? '#ffffff'
                    : selectedTemplate === 'fitness-energia'
                    ? '#ffffff'
                    : isModernTemplate ? '#ffffff' : selectedTemplateData.colors.accent + '20',
                  color: useCustomStyles ? customStyles.textColor : selectedTemplate === 'negro-premium' ? '#ffffff' : selectedTemplate === 'azul-serenidad' ? '#ffffff' : selectedTemplate === 'beige-minimal' ? '#374151' : selectedTemplate === 'rosa-glamour' ? '#581c87' : selectedTemplate === 'tarjeta-profesional' ? '#be185d' : selectedTemplate === 'verde-natural' ? '#065f46' : selectedTemplate === 'neon-cyber' ? '#00ff88' : selectedTemplate === 'violeta-creativo' ? '#ffffff' : selectedTemplate === 'coral-tropical' ? '#1e40af' : selectedTemplate === 'fitness-energia' ? '#dc2626' : isModernTemplate ? '#374151' : selectedTemplateData.colors.primary,
                  backdropFilter: selectedTemplateData.layout.cardStyle === 'glassmorphism' || selectedTemplate === 'neon-cyber' ? 'blur(10px)' : 'none',
                  border: selectedTemplate === 'negro-premium' ? 'none' : selectedTemplate === 'neon-cyber' ? '1px solid rgba(0, 255, 136, 0.3)' : isModernTemplate ? '1px solid #e5e7eb' : `1px solid ${selectedTemplateData.colors.accent}20`,
                  boxShadow: useCustomStyles && customStyles.buttonStyle === 'solid-shadow' ? `4px 4px 0px ${customStyles.shadowColor}` : selectedTemplate === 'tarjeta-profesional' ? '4px 4px 0px #be185d' : isModernTemplate ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none'
                }}
              >
                {action}
              </div>
            );
          })}
        </div>

        {/* Navegación inferior */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
          <div 
            className={`rounded-full flex items-center justify-center text-xs shadow-md transition-all duration-300 hover:scale-110 ${
              selectedTemplate === 'tarjeta-profesional' ? 'w-6 h-6' : 'w-8 h-8'
            }`}
            style={{ 
              backgroundColor: selectedTemplate === 'negro-premium' ? 'transparent' : selectedTemplate === 'azul-serenidad' ? '#581c87' : selectedTemplate === 'beige-minimal' ? '#ffffff' : selectedTemplate === 'rosa-glamour' ? '#581c87' : selectedTemplate === 'tarjeta-profesional' ? '#ffffff' : selectedTemplate === 'verde-natural' ? '#065f46' : selectedTemplate === 'neon-cyber' ? 'rgba(0, 255, 136, 0.2)' : selectedTemplate === 'violeta-creativo' ? '#374151' : selectedTemplate === 'coral-tropical' ? '#dbeafe' : selectedTemplate === 'fitness-energia' ? '#ffffff' : isModernTemplate ? '#ffffff' : selectedTemplateData.colors.accent + '30',
              color: selectedTemplate === 'negro-premium' ? '#ffffff' : selectedTemplate === 'azul-serenidad' ? '#ffffff' : selectedTemplate === 'beige-minimal' ? '#374151' : selectedTemplate === 'rosa-glamour' ? '#ffffff' : selectedTemplate === 'tarjeta-profesional' ? '#be185d' : selectedTemplate === 'verde-natural' ? '#ffffff' : selectedTemplate === 'neon-cyber' ? '#00ff88' : selectedTemplate === 'violeta-creativo' ? '#ffffff' : selectedTemplate === 'coral-tropical' ? '#1e40af' : selectedTemplate === 'fitness-energia' ? '#dc2626' : isModernTemplate ? '#6b7280' : selectedTemplateData.colors.primary,
              border: selectedTemplate === 'negro-premium' ? '1px solid #ffffff' : selectedTemplate === 'tarjeta-profesional' ? '1px solid #be185d' : selectedTemplate === 'neon-cyber' ? '1px solid rgba(0, 255, 136, 0.5)' : isModernTemplate ? '1px solid #e5e7eb' : 'none',
              boxShadow: isModernTemplate ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none'
            }}
          >
            ←
          </div>
          <div 
            className={`rounded-full flex items-center justify-center text-xs shadow-md transition-all duration-300 hover:scale-110 ${
              selectedTemplate === 'tarjeta-profesional' ? 'w-10 h-10' : 'w-8 h-8'
            }`}
            style={{ 
              backgroundColor: selectedTemplate === 'negro-premium' ? 'transparent' : selectedTemplate === 'azul-serenidad' ? '#581c87' : selectedTemplate === 'beige-minimal' ? '#ffffff' : selectedTemplate === 'rosa-glamour' ? '#581c87' : selectedTemplate === 'tarjeta-profesional' ? '#be185d' : selectedTemplate === 'verde-natural' ? '#065f46' : selectedTemplate === 'neon-cyber' ? 'rgba(0, 255, 136, 0.2)' : selectedTemplate === 'violeta-creativo' ? '#374151' : selectedTemplate === 'coral-tropical' ? '#dbeafe' : selectedTemplate === 'fitness-energia' ? '#dc2626' : isModernTemplate ? '#ffffff' : selectedTemplateData.colors.accent + '30',
              color: selectedTemplate === 'negro-premium' ? '#ffffff' : selectedTemplate === 'azul-serenidad' ? '#ffffff' : selectedTemplate === 'beige-minimal' ? '#374151' : selectedTemplate === 'rosa-glamour' ? '#ffffff' : selectedTemplate === 'tarjeta-profesional' ? '#ffffff' : selectedTemplate === 'verde-natural' ? '#ffffff' : selectedTemplate === 'neon-cyber' ? '#00ff88' : selectedTemplate === 'violeta-creativo' ? '#ffffff' : selectedTemplate === 'coral-tropical' ? '#1e40af' : selectedTemplate === 'fitness-energia' ? '#ffffff' : isModernTemplate ? '#6b7280' : selectedTemplateData.colors.primary,
              border: selectedTemplate === 'negro-premium' ? '1px solid #ffffff' : selectedTemplate === 'neon-cyber' ? '1px solid rgba(0, 255, 136, 0.5)' : isModernTemplate ? '1px solid #e5e7eb' : 'none',
              boxShadow: isModernTemplate ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none'
            }}
          >
            🏠
          </div>
          <div 
            className={`rounded-full flex items-center justify-center text-xs shadow-md transition-all duration-300 hover:scale-110 ${
              selectedTemplate === 'tarjeta-profesional' ? 'w-6 h-6' : 'w-8 h-8'
            }`}
            style={{ 
              backgroundColor: selectedTemplate === 'negro-premium' ? 'transparent' : selectedTemplate === 'azul-serenidad' ? '#581c87' : selectedTemplate === 'beige-minimal' ? '#ffffff' : selectedTemplate === 'rosa-glamour' ? '#581c87' : selectedTemplate === 'tarjeta-profesional' ? '#ffffff' : selectedTemplate === 'verde-natural' ? '#065f46' : selectedTemplate === 'neon-cyber' ? 'rgba(0, 255, 136, 0.2)' : selectedTemplate === 'violeta-creativo' ? '#374151' : selectedTemplate === 'coral-tropical' ? '#25d366' : selectedTemplate === 'fitness-energia' ? '#ffffff' : isModernTemplate ? '#3b82f6' : selectedTemplateData.colors.primary,
              color: selectedTemplate === 'negro-premium' ? '#ffffff' : selectedTemplate === 'azul-serenidad' ? '#ffffff' : selectedTemplate === 'beige-minimal' ? '#374151' : selectedTemplate === 'rosa-glamour' ? '#ffffff' : selectedTemplate === 'tarjeta-profesional' ? '#be185d' : selectedTemplate === 'verde-natural' ? '#ffffff' : selectedTemplate === 'neon-cyber' ? '#00ff88' : selectedTemplate === 'violeta-creativo' ? '#92400e' : selectedTemplate === 'coral-tropical' ? '#ffffff' : selectedTemplate === 'fitness-energia' ? '#dc2626' : isModernTemplate ? '#ffffff' : selectedTemplateData.colors.background
            }}
          >
            {selectedTemplate === 'verde-natural' ? '💬' : selectedTemplate === 'neon-cyber' ? '💻' : selectedTemplate === 'violeta-creativo' ? '⚖️' : selectedTemplate === 'coral-tropical' ? '💬' : selectedTemplate === 'fitness-energia' ? '💪' : '→'}
          </div>
        </div>

        {/* Botón WhatsApp - Solo para plantilla moderna */}
        {isModernTemplate && (
          <div className="absolute -top-16 right-0">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg"
              style={{ 
                backgroundColor: '#25D366',
                color: 'white'
              }}
            >
              💬
            </div>
          </div>
        )}
      </div>
    );
  };

  const handleHeaderChange = (field: keyof PageData['header'], value: string) => {
    setPageData(prev => ({
      ...prev,
      header: {
        ...prev.header,
        [field]: value
      }
    }));
  };

  const handleLinkToggle = (linkId: string) => {
    setPageData(prev => ({
      ...prev,
      links: prev.links.map(link => 
        link.id === linkId ? { ...link, visible: !link.visible } : link
      )
    }));
  };

  const handleSocialMediaToggle = (socialId: string) => {
    setPageData(prev => ({
      ...prev,
      socialMedia: prev.socialMedia.map(social => 
        social.id === socialId ? { ...social, visible: !social.visible } : social
      )
    }));
  };

  const handleAddCustomLink = () => {
    if (newCustomLink.name && newCustomLink.url) {
      const customLink: PageLink = {
        id: `custom-${Date.now()}`,
        name: newCustomLink.name,
        visible: true,
        isCustom: true,
        customName: newCustomLink.name,
        customUrl: newCustomLink.url,
      };
      
      setPageData(prev => ({
        ...prev,
        links: [...prev.links, customLink]
      }));
      
      setNewCustomLink({ name: '', url: '' });
    }
  };

  const handleRemoveCustomLink = (linkId: string) => {
    setPageData(prev => ({
      ...prev,
      links: prev.links.filter(link => link.id !== linkId)
    }));
  };

  const handleStyleChange = (templateId: string, styles: any) => {
    setCustomStyles(styles);
  };

  const handleSave = async () => {
    setIsLoading(true);
    // TODO: Implementar guardado en backend
    setTimeout(() => {
      setIsLoading(false);
      alert('Página guardada exitosamente');
    }, 1000);
  };

  const tabs = [
    { id: 'header', name: 'Cabecera', shortName: 'Cabecera', icon: '🎨' },
    { id: 'links', name: 'Menú', shortName: 'Menú', icon: '🔗' },
    { id: 'contact', name: 'Contacto', shortName: 'Contacto', icon: '📞' },
    { id: 'info', name: 'Más info', shortName: 'Info', icon: 'ℹ️' },
  ];

  const sections = [
    { id: 'contenido', name: 'Contenido', icon: '📝' },
    { id: 'plantillas', name: 'Plantillas', icon: '📱' },
    { id: 'estilos', name: 'Estilos', icon: '🎨' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Admin Navbar */}
      <AdminNavbar onMenuClick={() => setSidebarOpen(true)} />

      {/* Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      
      {/* Main Content */}
      <div className="pt-16">
                 <div className="max-w-full mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mb-6 shadow-lg">
              <span className="text-3xl">🌐</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              Mi página
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Personaliza cómo se ve tu página para tus clientes
            </p>
          </div>

          {/* Main Sections Menu */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-100">
              <div className="flex space-x-1">
                {sections.map(section => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 ${
                      activeSection === section.id
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-lg">{section.icon}</span>
                    <span>{section.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="flex justify-center">
            <div className="w-full">
              <div className="flex flex-col lg:flex-row gap-8 justify-center">
                {/* Main Content Section */}
                <div className={`space-y-8 w-full ${activeSection === 'plantillas' || activeSection === 'estilos' ? 'w-full' : 'max-w-lg mx-auto'}`}>
                  {activeSection === 'contenido' && (
                    <>
                      {/* Tabs */}
                      <div className="bg-white rounded-3xl p-2 shadow-xl border border-gray-100">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {tabs.map((tab, index) => (
                            <button
                              key={tab.id}
                              onClick={() => setActiveTab(tab.id)}
                              className={`py-3 px-2 sm:px-3 rounded-2xl font-medium transition-all duration-300 flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 relative ${
                                activeTab === tab.id
                                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                              } ${
                                isMobile && (index === 0 || index === 1) ? 'border-b-2 border-gray-200 sm:border-b-0' : ''
                              } ${
                                isMobile && (index === 2 || index === 3) ? 'border-t-2 border-gray-200 sm:border-t-0' : ''
                              }`}
                            >
                              <span className="text-lg sm:text-xl">{tab.icon}</span>
                              <span className="text-xs sm:text-sm font-medium leading-tight text-center">
                                {isMobile ? tab.shortName : tab.name}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Tab Content */}
                      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                        {activeTab === 'header' && (
                          <div className="space-y-6">
                            <div className="text-center mb-8">
                              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-4">
                                <span className="text-2xl">🎨</span>
                              </div>
                              <h2 className="text-2xl font-bold text-gray-900 mb-2">Cabecera</h2>
                              <p className="text-gray-600">Personaliza el encabezado de tu página</p>
                            </div>
                            
                            <div className="space-y-6">
                              <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">
                                  Título de la página
                                </label>
                                <input
                                  type="text"
                                  value={pageData.header.title}
                                  onChange={(e) => handleHeaderChange('title', e.target.value)}
                                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all duration-300 text-lg"
                                  placeholder="Título de tu negocio"
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">
                                  Subtítulo
                                </label>
                                <input
                                  type="text"
                                  value={pageData.header.subtitle}
                                  onChange={(e) => handleHeaderChange('subtitle', e.target.value)}
                                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all duration-300 text-lg"
                                  placeholder="Descripción breve"
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">
                                  Logo
                                </label>
                                <div className="border-2 border-dashed border-purple-300 rounded-2xl p-8 text-center bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all duration-300 cursor-pointer">
                                  <div className="text-4xl mb-3">📁</div>
                                  <p className="text-purple-600 font-medium">Subir logo</p>
                                  <p className="text-sm text-gray-500 mt-1">PNG, JPG hasta 5MB</p>
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">
                                  Imagen de portada
                                </label>
                                <div className="border-2 border-dashed border-purple-300 rounded-2xl p-8 text-center bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all duration-300 cursor-pointer">
                                  <div className="text-4xl mb-3">🖼️</div>
                                  <p className="text-purple-600 font-medium">Subir imagen de portada</p>
                                  <p className="text-sm text-gray-500 mt-1">PNG, JPG hasta 10MB</p>
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-4">
                                  Redes sociales
                                </label>
                                <div className="space-y-3">
                                  {pageData.socialMedia.map(social => (
                                    <div key={social.id} className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all duration-300">
                                      <div className="flex items-center space-x-3 w-full sm:w-auto">
                                        <input
                                          type="checkbox"
                                          checked={social.visible}
                                          onChange={() => handleSocialMediaToggle(social.id)}
                                          className="w-5 h-5 text-purple-600 rounded-lg focus:ring-purple-500 focus:ring-2"
                                        />
                                        <span className="text-2xl">{social.icon}</span>
                                        <span className="font-medium text-gray-900">{social.name}</span>
                                      </div>
                                      <input
                                        type="text"
                                        value={social.url}
                                        onChange={(e) => {
                                          setPageData(prev => ({
                                            ...prev,
                                            socialMedia: prev.socialMedia.map(s => 
                                              s.id === social.id ? { ...s, url: e.target.value } : s
                                            )
                                          }));
                                        }}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-sm"
                                        placeholder="URL"
                                      />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeTab === 'links' && (
                          <div className="space-y-6">
                            <div className="text-center mb-8">
                              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full mb-4">
                                <span className="text-2xl">🔗</span>
                              </div>
                              <h2 className="text-2xl font-bold text-gray-900 mb-2">Menú de navegación</h2>
                              <p className="text-gray-600">Configura los enlaces que verán tus clientes</p>
                            </div>
                            
                            <div className="space-y-3">
                              {pageData.links.map(link => (
                                <div key={link.id} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl hover:from-blue-100 hover:to-cyan-100 transition-all duration-300 border border-blue-100">
                                  <input
                                    type="checkbox"
                                    checked={link.visible}
                                    onChange={() => handleLinkToggle(link.id)}
                                    className="w-5 h-5 text-blue-600 rounded-lg focus:ring-blue-500 focus:ring-2"
                                  />
                                  <span className="flex-1 font-medium text-gray-900">{link.name}</span>
                                  {link.isCustom && (
                                    <button
                                      onClick={() => handleRemoveCustomLink(link.id)}
                                      className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-xl transition-all duration-300"
                                    >
                                      🗑️
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>

                            {/* Add Custom Link */}
                            <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-100">
                              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                <span className="mr-2">✨</span>
                                Agregar link personalizado
                              </h3>
                              <div className="space-y-4">
                                <input
                                  type="text"
                                  value={newCustomLink.name}
                                  onChange={(e) => setNewCustomLink(prev => ({ ...prev, name: e.target.value }))}
                                  className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300"
                                  placeholder="Nombre del link"
                                />
                                <input
                                  type="text"
                                  value={newCustomLink.url}
                                  onChange={(e) => setNewCustomLink(prev => ({ ...prev, url: e.target.value }))}
                                  className="w-full px-4 py-3 border-2 border-green-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300"
                                  placeholder="URL del link"
                                />
                                <button
                                  onClick={handleAddCustomLink}
                                  className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                                >
                                  ✨ Agregar link
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeTab === 'contact' && (
                          <div className="space-y-6">
                            <div className="text-center mb-8">
                              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full mb-4">
                                <span className="text-2xl">📞</span>
                              </div>
                              <h2 className="text-2xl font-bold text-gray-900 mb-2">Información de contacto</h2>
                              <p className="text-gray-600">Configura cómo tus clientes pueden contactarte</p>
                            </div>
                            
                            <div>
                              <label className="block text-sm font-semibold text-gray-700 mb-3">
                                WhatsApp
                              </label>
                              <div className="relative">
                                <input
                                  type="text"
                                  value={pageData.contact.whatsapp}
                                  onChange={(e) => setPageData(prev => ({
                                    ...prev,
                                    contact: { ...prev.contact, whatsapp: e.target.value }
                                  }))}
                                  className="w-full px-6 py-4 pl-16 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300 text-lg"
                                  placeholder="+54 11 1234-5678"
                                />
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-2xl">
                                  💬
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeTab === 'info' && (
                          <div className="space-y-6">
                            <div className="text-center mb-8">
                              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-100 to-red-100 rounded-full mb-4">
                                <span className="text-2xl">ℹ️</span>
                              </div>
                              <h2 className="text-2xl font-bold text-gray-900 mb-2">Más información</h2>
                              <p className="text-gray-600">Comparte más detalles sobre tu negocio</p>
                            </div>
                            
                            <div className="space-y-6">
                              <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">
                                  Descripción del negocio
                                </label>
                                <textarea
                                  value={pageData.moreInfo.description}
                                  onChange={(e) => setPageData(prev => ({
                                    ...prev,
                                    moreInfo: { ...prev.moreInfo, description: e.target.value }
                                  }))}
                                  rows={4}
                                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-100 focus:border-orange-500 transition-all duration-300 resize-none"
                                  placeholder="Describe tu negocio..."
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">
                                  Imagen de capacitación
                                </label>
                                <div className="border-2 border-dashed border-orange-300 rounded-2xl p-8 text-center bg-gradient-to-r from-orange-50 to-red-50 hover:from-orange-100 hover:to-red-100 transition-all duration-300 cursor-pointer">
                                  <div className="text-4xl mb-3">📚</div>
                                  <p className="text-orange-600 font-medium">Subir imagen de capacitación</p>
                                  <p className="text-sm text-gray-500 mt-1">PNG, JPG hasta 10MB</p>
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-3">
                                  Experiencia y trabajos anteriores
                                </label>
                                <textarea
                                  value={pageData.moreInfo.experience}
                                  onChange={(e) => setPageData(prev => ({
                                    ...prev,
                                    moreInfo: { ...prev.moreInfo, experience: e.target.value }
                                  }))}
                                  rows={6}
                                  className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-100 focus:border-orange-500 transition-all duration-300 resize-none"
                                  placeholder="Describe tu experiencia..."
                                />
                              </div>
                            </div>
                          </div>
                        )}


                      </div>
                    </>
                  )}

                  {activeSection === 'plantillas' && (
                     <div className="w-full">
                                               {/* Layout fijo para desktop */}
                                                                          <div className="hidden lg:flex lg:flex-row">
                           {/* Headers fijos alineados */}
                           <div className="w-1/2 pr-8">
                             <div className="text-center mb-6">
                               <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-4">
                                 <span className="text-2xl">📱</span>
                               </div>
                               <h2 className="text-2xl font-bold text-gray-900 mb-2">Seleccionar plantilla</h2>
                               <p className="text-gray-600">Elige el diseño que mejor represente tu negocio</p>
                             </div>
                           </div>

                           <div className="w-1/2 flex-shrink-0">
                             <div className="text-center mb-6">
                               <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full mb-4">
                                 <span className="text-2xl">👁️</span>
                               </div>
                               <h2 className="text-2xl font-bold text-gray-900 mb-2">Vista previa en tiempo real</h2>
                               <p className="text-gray-600">Así se verá tu página con la plantilla seleccionada</p>
                             </div>
                           </div>
                         </div>

                         {/* Contenido con scroll independiente */}
                         <div className="hidden lg:flex lg:flex-row">
                           {/* Selector de plantillas - Lado izquierdo */}
                           <div className="w-1/2 pr-8">
                             <TemplateSelector 
                               selectedTemplate={selectedTemplate}
                               onTemplateSelect={setSelectedTemplate}
                             />
                           </div>

                           {/* Vista previa fija - Lado derecho */}
                           <div className="w-1/2 flex-shrink-0">
                                                         <div className="sticky top-16 w-full">
                             
                                                           {/* Contenedor de vista previa */}
                              <div className="bg-white rounded-3xl p-4 shadow-xl border border-gray-100">
                                                               <div className="flex justify-center mb-3">
                                  <div className="flex space-x-2 bg-gray-100 rounded-lg p-1">
                                   <button className="px-4 py-2 bg-white rounded-md text-sm font-medium text-gray-900 shadow-sm">
                                     Vista previa celular
                                   </button>
                                   <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900">
                                     Vista previa escritorio
                                   </button>
                                 </div>
                               </div>
                               
                                                               {/* Teléfono de vista previa */}
                                                                 <div className="flex justify-center">
                                   <div className="relative w-[220px] h-[420px] bg-green-800 rounded-3xl shadow-2xl border-4 border-green-900 overflow-hidden">
                                   {/* Status Bar */}
                                   <div className="absolute top-0 left-0 right-0 h-8 bg-black flex items-center justify-between px-4 text-white text-xs">
                                     <span>3:54</span>
                                     <div className="flex items-center space-x-1">
                                       <span>4G</span>
                                       <div className="w-4 h-2 bg-white rounded-sm flex items-center">
                                         <div className="w-3 h-1 bg-green-500 rounded-sm ml-0.5"></div>
                                       </div>
                                     </div>
                                   </div>

                                   {/* Contenido del teléfono */}
                                   {renderTemplatePreview()}
                                 </div>
                               </div>

                                                               {/* Enlaces de acción */}
                                <div className="flex justify-center space-x-4 mt-4">
                                 <button className="text-purple-600 hover:text-purple-700 font-medium">
                                   Ver mi página
                                 </button>
                                 <button className="text-purple-600 hover:text-purple-700 font-medium">
                                   Compartir
                                 </button>
                               </div>
                             </div>
                           </div>
                         </div>
                       </div>

                       {/* Vista móvil - Solo selector de plantillas */}
                       <div className="lg:hidden">
                         <div className="text-center mb-8">
                           <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-4">
                             <span className="text-2xl">📱</span>
                           </div>
                           <h2 className="text-2xl font-bold text-gray-900 mb-2">Seleccionar plantilla</h2>
                           <p className="text-gray-600">Elige el diseño que mejor represente tu negocio</p>
                         </div>
                         
                         <TemplateSelector 
                           selectedTemplate={selectedTemplate}
                           onTemplateSelect={setSelectedTemplate}
                         />
                       </div>
                     </div>
                   )}

                  {activeSection === 'estilos' && (
                    <StyleCustomizer 
                      selectedTemplate={templates.find(t => t.id === selectedTemplate) || null}
                      onStyleChange={handleStyleChange}
                      onTemplateSelect={setSelectedTemplate}
                      customStyles={customStyles}
                    />
                  )}
                </div>

                {/* Preview Section */}
                {showPreview && (
                  <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 w-full max-w-lg mx-auto">
                    <div className="text-center mb-8">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-4">
                        <span className="text-2xl">👁️</span>
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">Vista previa</h2>
                      <p className="text-gray-600">Así se verá tu página para los clientes</p>
                    </div>
                    
                    <div className="border-2 border-gray-200 rounded-3xl p-6 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
                      {/* Header Preview */}
                      <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-gray-900 mb-3">
                          {pageData.header.title}
                        </h1>
                        <p className="text-gray-600 mb-6 text-lg">
                          {pageData.header.subtitle}
                        </p>
                        
                        {/* Social Media */}
                        <div className="flex justify-center space-x-6 mb-6">
                          {pageData.socialMedia.filter(s => s.visible).map(social => (
                            <a key={social.id} href={social.url} className="text-3xl hover:scale-110 transition-transform duration-300">
                              {social.icon}
                            </a>
                          ))}
                        </div>
                      </div>

                      {/* Links Preview */}
                      <div className="space-y-3 mb-8">
                        {pageData.links.filter(link => link.visible).map(link => (
                          <div key={link.id} className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl text-center border border-purple-100 hover:from-purple-100 hover:to-pink-100 transition-all duration-300 cursor-pointer">
                            <span className="font-medium text-gray-900">{link.name}</span>
                          </div>
                        ))}
                      </div>

                      {/* Contact Preview */}
                      <div className="text-center mb-8">
                        <a 
                          href={`https://wa.me/${pageData.contact.whatsapp.replace(/\D/g, '')}`}
                          className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                        >
                          <span className="mr-3 text-xl">💬</span>
                          Contactar por WhatsApp
                        </a>
                      </div>

                      {/* More Info Preview */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-bold text-gray-900 mb-3 text-lg">Sobre nosotros</h3>
                          <p className="text-gray-600 leading-relaxed">{pageData.moreInfo.description}</p>
                        </div>
                        
                        <div>
                          <h3 className="font-bold text-gray-900 mb-3 text-lg">Experiencia</h3>
                          <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                            {pageData.moreInfo.experience}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons - Moved to bottom */}
          <div className="flex flex-col sm:flex-row gap-4 mt-12 justify-center">
            {/* Vista previa solo en móvil */}
            <div className="lg:hidden">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 ${
                  showPreview 
                    ? 'bg-gray-600 text-white hover:bg-gray-700' 
                    : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700'
                }`}
              >
                <span className="text-lg">{showPreview ? '👁️‍🗨️' : '👁️'}</span>
                <span className="text-sm">{showPreview ? 'Ocultar vista previa' : 'Vista previa'}</span>
              </button>
            </div>
            
            <button
              onClick={handleSave}
              disabled={isLoading}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 ${
                isLoading 
                  ? 'bg-gray-400 text-white cursor-not-allowed' 
                  : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700'
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span className="text-sm">Guardando...</span>
                </>
              ) : (
                <>
                  <span className="text-lg">💾</span>
                  <span className="text-sm">Guardar cambios</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 