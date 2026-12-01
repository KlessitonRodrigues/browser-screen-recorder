'use client';

import { useCallback, useEffect, useState } from 'react';

import i18n from '../config/config.i18n';

export type languageOption = 'en' | 'pt';

const STORAGE_KEY = 'language';
const DEFAULT_LANGUAGE: languageOption = 'pt';

const isLanguageOption = (value: string | null): value is languageOption =>
  value === 'en' || value === 'pt';

const getStoredLanguage = (): languageOption => {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;

  const stored = window.localStorage.getItem(STORAGE_KEY);
  return isLanguageOption(stored) ? stored : DEFAULT_LANGUAGE;
};

export const useLanguage = () => {
  const [language, setLanguage] = useState<languageOption>(DEFAULT_LANGUAGE);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = getStoredLanguage();
    setLanguage(stored);
    i18n.changeLanguage(stored);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
    i18n.changeLanguage(language);
  }, [language, mounted]);

  const toggleLanguage = useCallback(() => {
    setLanguage(previous => (previous === 'en' ? 'pt' : 'en'));
  }, []);

  return {
    language,
    setLanguage,
    toggleLanguage,
  };
};

export default useLanguage;
