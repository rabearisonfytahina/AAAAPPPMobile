// --- Fichier: LanguageContext.js ---
import React, { createContext, useContext, useState } from 'react';
import { translations } from '../langue/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('fr');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleLanguage = () => {
    setCurrentLanguage(prev => prev === 'fr' ? 'mg' : 'fr');
  };

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const t = (key) => {
    return translations[currentLanguage][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ 
      currentLanguage, 
      toggleLanguage, 
      isDarkMode,
      toggleTheme,
      t 
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};