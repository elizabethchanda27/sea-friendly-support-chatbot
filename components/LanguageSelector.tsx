'use client';

import { languages, Language } from '@/data/languages';
import { Globe } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface LanguageSelectorProps {
  selectedLanguage: string;
  onLanguageChange: (code: string) => void;
  currentLanguageTranslations: Record<string, string>;
}

export default function LanguageSelector({
  selectedLanguage,
  onLanguageChange,
  currentLanguageTranslations,
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedLang = languages.find((lang) => lang.code === selectedLanguage) || languages[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 bg-white border-2 border-primary-300 rounded-xl px-4 py-3 hover:border-primary-500 transition-colors shadow-sm text-lg font-medium min-h-[60px] w-full sm:w-auto"
        aria-label="Select language"
        aria-expanded={isOpen}
      >
        <Globe className="w-6 h-6 text-primary-600" />
        <span className="text-2xl">{selectedLang.flag}</span>
        <span className="text-gray-800">{selectedLang.nativeName}</span>
        <svg
          className={`w-5 h-5 text-gray-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 left-0 right-0 sm:right-auto sm:w-80 bg-white border-2 border-primary-200 rounded-xl shadow-xl z-50 max-h-[400px] overflow-y-auto">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                onLanguageChange(lang.code);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-primary-50 transition-colors text-left ${
                selectedLanguage === lang.code ? 'bg-primary-100' : ''
              }`}
            >
              <span className="text-2xl">{lang.flag}</span>
              <div className="flex-1">
                <div className="font-medium text-lg text-gray-800">{lang.nativeName}</div>
                <div className="text-sm text-gray-600">{lang.name}</div>
              </div>
              {selectedLanguage === lang.code && (
                <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
