import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from '../../public/i18n/en.json';
import pt from '../../public/i18n/pt.json';

const resources = {
  en: { translation: en },
  pt: { translation: pt },
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: 'pt',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });
}

export default i18n;
