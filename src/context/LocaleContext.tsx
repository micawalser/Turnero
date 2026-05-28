'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  defaultLocaleOptionId,
  homeTranslations,
  localeOptions,
  type Locale,
  type LocaleOption,
} from '@/lib/i18n/translations';

const STORAGE_KEY = 'turnero-locale-option';

interface LocaleContextValue {
  locale: Locale;
  selectedOption: LocaleOption;
  setSelectedOptionId: (id: string) => void;
  t: (typeof homeTranslations)[Locale];
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function getStoredOptionId(): string {
  if (typeof window === 'undefined') return defaultLocaleOptionId;
  const stored = localStorage.getItem(STORAGE_KEY);
  return localeOptions.some((o) => o.id === stored) ? stored! : defaultLocaleOptionId;
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [selectedOptionId, setSelectedOptionIdState] = useState(defaultLocaleOptionId);

  useEffect(() => {
    setSelectedOptionIdState(getStoredOptionId());
  }, []);

  const selectedOption = useMemo(
    () => localeOptions.find((o) => o.id === selectedOptionId) ?? localeOptions[0],
    [selectedOptionId]
  );

  const locale = selectedOption.locale;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setSelectedOptionId = useCallback((id: string) => {
    const option = localeOptions.find((o) => o.id === id);
    if (!option) return;
    setSelectedOptionIdState(id);
    localStorage.setItem(STORAGE_KEY, id);
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      selectedOption,
      setSelectedOptionId,
      t: homeTranslations[locale],
    }),
    [locale, selectedOption, setSelectedOptionId]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale debe usarse dentro de LocaleProvider');
  }
  return context;
}
