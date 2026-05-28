export type Locale = 'es' | 'en' | 'pt';

export interface LocaleOption {
  id: string;
  country: string;
  flag: string;
  locale: Locale;
  languageLabel: string;
}

export const localeOptions: LocaleOption[] = [
  {
    id: 'ar',
    country: 'Argentina',
    flag: '🇦🇷',
    locale: 'es',
    languageLabel: 'Español',
  },
  {
    id: 'uy',
    country: 'Uruguay',
    flag: '🇺🇾',
    locale: 'es',
    languageLabel: 'Español',
  },
  {
    id: 'mx',
    country: 'México',
    flag: '🇲🇽',
    locale: 'es',
    languageLabel: 'Español',
  },
  {
    id: 'br',
    country: 'Brasil',
    flag: '🇧🇷',
    locale: 'pt',
    languageLabel: 'Português',
  },
  {
    id: 'us',
    country: 'English',
    flag: '🇺🇸',
    locale: 'en',
    languageLabel: 'English',
  },
];

export const defaultLocaleOptionId = 'ar';

type HomeTranslations = {
  user: string;
  headlinePrefix: string;
  words: string[];
  description: string;
  descriptionHighlight: string;
  cta: string;
};

export const homeTranslations: Record<Locale, HomeTranslations> = {
  es: {
    user: 'usuario',
    headlinePrefix: '¿Ofreces',
    words: ['turnos', 'sesiones', 'capacitaciones', 'clases'],
    description: 'Crea tu tienda online en minutos y',
    descriptionHighlight: 'acepta reservas las 24 horas.',
    cta: 'Empezar gratis',
  },
  en: {
    user: 'user',
    headlinePrefix: 'Do you offer',
    words: ['appointments', 'sessions', 'trainings', 'classes'],
    description: 'Create your online store in minutes and',
    descriptionHighlight: 'accept bookings 24/7.',
    cta: 'Start for free',
  },
  pt: {
    user: 'usuário',
    headlinePrefix: 'Você oferece',
    words: ['agendamentos', 'sessões', 'treinamentos', 'aulas'],
    description: 'Crie sua loja online em minutos e',
    descriptionHighlight: 'aceite reservas 24 horas.',
    cta: 'Começar grátis',
  },
};
