export interface Template {
  id: string;
  name: string;
  description: string;
  category: 'belleza' | 'salud' | 'profesional' | 'moderno' | 'elegante' | 'fitness';
  preview: string; // URL de la imagen de preview
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
  layout: {
    headerStyle: 'centered' | 'left-aligned' | 'minimal';
    cardStyle: 'rounded' | 'square' | 'glassmorphism';
    spacing: 'compact' | 'comfortable' | 'spacious';
  };
  features: {
    hasGradient: boolean;
    hasShadows: boolean;
    hasAnimations: boolean;
    hasIcons: boolean;
  };
  config: {
    showSocialMedia: boolean;
    showContactButton: boolean;
    showDescription: boolean;
    showServices: boolean;
  };
}

export interface TemplateConfig {
  templates: Template[];
} 