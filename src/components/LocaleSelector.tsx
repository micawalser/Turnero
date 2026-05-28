'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/context/LocaleContext';
import { localeOptions } from '@/lib/i18n/translations';

function Flag({ emoji }: { emoji: string }) {
  return (
    <span
      className="inline-flex h-5 w-6 shrink-0 items-center justify-center text-[1.125rem] leading-none"
      aria-hidden
    >
      {emoji}
    </span>
  );
}

export default function LocaleSelector({ className = '' }: { className?: string }) {
  const { selectedOption, setSelectedOptionId } = useLocale();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Region e idioma: ${selectedOption.country}, ${selectedOption.languageLabel}`}
        className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5 text-left transition-colors hover:bg-card-hover hover:border-border-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-background"
      >
        <Flag emoji={selectedOption.flag} />
        <span className="hidden min-w-0 sm:inline">
          <span className="block truncate text-sm font-medium leading-tight text-foreground">
            {selectedOption.country}
          </span>
          <span className="block truncate text-xs leading-tight text-foreground-muted">
            {selectedOption.languageLabel}
          </span>
        </span>
        <span className="inline text-sm font-medium text-foreground sm:hidden">
          {selectedOption.languageLabel}
        </span>
        <svg
          className={`h-4 w-4 shrink-0 text-foreground-subtle transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Seleccionar region e idioma"
          className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-card py-1 shadow-lg shadow-black/20"
        >
          {localeOptions.map((option) => {
            const isSelected = option.id === selectedOption.id;
            return (
              <li key={option.id} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedOptionId(option.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-card-hover ${
                    isSelected ? 'bg-primary-muted' : ''
                  }`}
                >
                  <Flag emoji={option.flag} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {option.country}
                    </span>
                    <span className="block truncate text-xs text-foreground-muted">
                      {option.languageLabel}
                    </span>
                  </span>
                  {isSelected && (
                    <svg
                      className="h-4 w-4 shrink-0 text-primary"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
