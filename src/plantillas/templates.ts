import { Template } from './types';

export const templates: Template[] = [
  {
    id: 'tarjeta-profesional',
    name: 'Gris Gradiente',
    description: 'Perfecto para esteticistas y salones de belleza con gradiente rosa suave',
    category: 'profesional',
    preview: '/templates/tarjeta-profesional.jpg',
    colors: {
      primary: '#374151',
      secondary: '#9ca3af',
      accent: '#10b981',
      background: '#f3f4f6',
    },
    layout: {
      headerStyle: 'centered',
      cardStyle: 'rounded',
      spacing: 'comfortable',
    },
    features: {
      hasGradient: true,
      hasShadows: true,
      hasAnimations: true,
      hasIcons: true,
    },
    config: {
      showSocialMedia: true,
      showContactButton: true,
      showDescription: true,
      showServices: true,
    },
  },
  {
    id: 'rosa-glamour',
    name: 'Rosa Femenino',
    description: 'Ideal para manicuristas y nail artists con fondo rosa vibrante',
    category: 'belleza',
    preview: '/templates/rosa-glamour.jpg',
    colors: {
      primary: '#be185d',
      secondary: '#f9a8d4',
      accent: '#ffffff',
      background: '#fce7f3',
    },
    layout: {
      headerStyle: 'centered',
      cardStyle: 'rounded',
      spacing: 'spacious',
    },
    features: {
      hasGradient: true,
      hasShadows: true,
      hasAnimations: true,
      hasIcons: true,
    },
    config: {
      showSocialMedia: true,
      showContactButton: true,
      showDescription: true,
      showServices: true,
    },
  },
  {
    id: 'negro-premium',
    name: 'Negro Premium',
    description: 'Diseño elegante para barberías y peluquerías masculinas',
    category: 'elegante',
    preview: '/templates/negro-premium.jpg',
    colors: {
      primary: '#fbbf24',
      secondary: '#374151',
      accent: '#ffffff',
      background: '#111827',
    },
    layout: {
      headerStyle: 'centered',
      cardStyle: 'rounded',
      spacing: 'comfortable',
    },
    features: {
      hasGradient: false,
      hasShadows: true,
      hasAnimations: true,
      hasIcons: true,
    },
    config: {
      showSocialMedia: true,
      showContactButton: true,
      showDescription: true,
      showServices: true,
    },
  },
  {
    id: 'azul-serenidad',
    name: 'Azul Cielo',
    description: 'Perfecto para maquilladoras profesionales con gradiente violeta',
    category: 'salud',
    preview: '/templates/azul-serenidad.jpg',
    colors: {
      primary: '#1e40af',
      secondary: '#93c5fd',
      accent: '#3b82f6',
      background: '#dbeafe',
    },
    layout: {
      headerStyle: 'centered',
      cardStyle: 'rounded',
      spacing: 'spacious',
    },
    features: {
      hasGradient: true,
      hasShadows: true,
      hasAnimations: true,
      hasIcons: true,
    },
    config: {
      showSocialMedia: true,
      showContactButton: true,
      showDescription: true,
      showServices: true,
    },
  },
  {
    id: 'neon-cyber',
    name: 'Neon Cyber',
    description: 'Diseño futurista para desarrolladores y profesionales tech',
    category: 'moderno',
    preview: '/templates/neon-cyber.jpg',
    colors: {
      primary: '#00ff88',
      secondary: '#ff0080',
      accent: '#00d4ff',
      background: '#0f0f23',
    },
    layout: {
      headerStyle: 'centered',
      cardStyle: 'glassmorphism',
      spacing: 'comfortable',
    },
    features: {
      hasGradient: true,
      hasShadows: true,
      hasAnimations: true,
      hasIcons: true,
    },
    config: {
      showSocialMedia: true,
      showContactButton: true,
      showDescription: true,
      showServices: true,
    },
  },
  {
    id: 'beige-minimal',
    name: 'Beige Minimal',
    description: 'Ideal para médicos y profesionales de la salud con diseño limpio',
    category: 'elegante',
    preview: '/templates/beige-minimal.jpg',
    colors: {
      primary: '#a3a3a3',
      secondary: '#d4d4d8',
      accent: '#78716c',
      background: '#fafaf9',
    },
    layout: {
      headerStyle: 'centered',
      cardStyle: 'rounded',
      spacing: 'spacious',
    },
    features: {
      hasGradient: true,
      hasShadows: false,
      hasAnimations: false,
      hasIcons: true,
    },
    config: {
      showSocialMedia: true,
      showContactButton: true,
      showDescription: true,
      showServices: true,
    },
  },
  {
    id: 'verde-natural',
    name: 'Verde Bosque',
    description: 'Perfecto para terapeutas holísticos y profesionales espirituales',
    category: 'salud',
    preview: '/templates/verde-natural.jpg',
    colors: {
      primary: '#14532d',
      secondary: '#34d399',
      accent: '#10b981',
      background: '#ecfdf5',
    },
    layout: {
      headerStyle: 'centered',
      cardStyle: 'rounded',
      spacing: 'comfortable',
    },
    features: {
      hasGradient: true,
      hasShadows: true,
      hasAnimations: true,
      hasIcons: true,
    },
    config: {
      showSocialMedia: true,
      showContactButton: true,
      showDescription: true,
      showServices: true,
    },
  },
  {
    id: 'violeta-creativo',
    name: 'Violeta Místico',
    description: 'Diseño profesional para estudios jurídicos y abogados',
    category: 'moderno',
    preview: '/templates/violeta-creativo.jpg',
    colors: {
      primary: '#581c87',
      secondary: '#c4b5fd',
      accent: '#a855f7',
      background: '#f5f3ff',
    },
    layout: {
      headerStyle: 'centered',
      cardStyle: 'rounded',
      spacing: 'comfortable',
    },
    features: {
      hasGradient: true,
      hasShadows: true,
      hasAnimations: true,
      hasIcons: true,
    },
    config: {
      showSocialMedia: true,
      showContactButton: true,
      showDescription: true,
      showServices: true,
    },
  },
  {
    id: 'coral-tropical',
    name: 'Coral Tropical',
    description: 'Ideal para clínicas veterinarias y servicios para mascotas',
    category: 'belleza',
    preview: '/templates/coral-tropical.jpg',
    colors: {
      primary: '#f97316',
      secondary: '#fed7aa',
      accent: '#ea580c',
      background: '#fff7ed',
    },
    layout: {
      headerStyle: 'centered',
      cardStyle: 'rounded',
      spacing: 'spacious',
    },
    features: {
      hasGradient: true,
      hasShadows: true,
      hasAnimations: true,
      hasIcons: true,
    },
    config: {
      showSocialMedia: true,
      showContactButton: true,
      showDescription: true,
      showServices: true,
    },
  },
  {
    id: 'fitness-energia',
    name: 'Fitness Energía',
    description: 'Diseño energético para entrenadores personales y gimnasios',
    category: 'fitness',
    preview: '/templates/fitness-energia.jpg',
    colors: {
      primary: '#dc2626',
      secondary: '#fca5a5',
      accent: '#ef4444',
      background: '#fef2f2',
    },
    layout: {
      headerStyle: 'centered',
      cardStyle: 'rounded',
      spacing: 'comfortable',
    },
    features: {
      hasGradient: true,
      hasShadows: true,
      hasAnimations: true,
      hasIcons: true,
    },
    config: {
      showSocialMedia: true,
      showContactButton: true,
      showDescription: true,
      showServices: true,
    },
  },
];

export function getTemplatesByCategory(category: string): Template[] {
  return templates.filter(template => template.category === category);
}

export function getCategories(): string[] {
  const categories = templates.map(template => template.category);
  return [...new Set(categories)];
}