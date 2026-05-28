'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import LocaleSelector from '@/components/LocaleSelector';
import { useLocale } from '@/context/LocaleContext';

export default function HomePage() {
  const { t } = useLocale();
  const [currentWord, setCurrentWord] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const words = t.words;

  useEffect(() => {
    setCurrentWord(0);
  }, [t.headlinePrefix]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentWord((prev) => (prev + 1) % words.length);
        setIsAnimating(false);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-lg md:text-xl font-bold text-gray-900">turnero</span>
            </div>
            
            <LocaleSelector />
            
            {/* User Menu */}
            <div className="flex items-center space-x-1 md:space-x-2">
              <div className="w-7 h-7 md:w-8 md:h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="hidden sm:block text-sm text-gray-600">{t.user}</span>
              <svg className="w-3 h-3 md:w-4 md:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center min-h-[calc(100vh-80px)] px-4 py-8 md:py-12">
        <div className="text-center w-full max-w-2xl mx-auto px-4 flex flex-col items-center justify-center">
          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight text-center">
            {t.headlinePrefix}{' '}
            <span 
              className={`inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 ${
                isAnimating 
                  ? 'transform scale-110 rotate-2 opacity-0' 
                  : 'transform scale-100 rotate-0 opacity-100'
              }`}
            >
              {words[currentWord]}?
            </span>
          </h1>
          
          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 md:mb-8 leading-relaxed px-2 text-center max-w-lg mx-auto">
            {t.description}{' '}
            <span className="text-purple-600 font-semibold">
              {t.descriptionHighlight}
            </span>
          </p>
          
          {/* CTA Button */}
          <div className="w-full flex justify-center">
            <Link 
              href="/registro"
              className="inline-block bg-blue-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg text-base md:text-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 w-full sm:w-auto text-center"
            >
              {t.cta}
            </Link>
          </div>
          
          {/* Bottom Gradient */}
          <div className="mt-8 md:mt-12 w-full max-w-md h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full opacity-20 blur-sm animate-pulse"></div>
        </div>
      </main>
    </div>
  );
}
