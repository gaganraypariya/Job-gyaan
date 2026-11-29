'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const LanguageContext = createContext(null)

export const translations = {
  en: {
    Home: 'Home',
    'Latest Jobs': 'Latest Jobs',
    Search: 'Search',
    Results: 'Results',
    'Admit Card': 'Admit Card',
    'Answer Key': 'Answer Key',
    Syllabus: 'Syllabus',
    Admission: 'Admission',
  },
  hi: {
    Home: 'होम',
    'Latest Jobs': 'लेटेस्ट जॉब्स',
    Search: 'खोजें',
    Results: 'रिजल्ट्स',
    'Admit Card': 'एडमिट कार्ड',
    'Answer Key': 'उत्तर कुंजी',
    Syllabus: 'पाठ्यक्रम',
    Admission: 'प्रवेश',
  },
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem('language')
      if (savedLanguage === 'en' || savedLanguage === 'hi') setLanguage(savedLanguage)
    } catch {
      // localStorage may be unavailable; keep the default language.
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem('language', language)
    } catch {
      // Continue using the in-memory language if storage is unavailable.
    }
  }, [language, ready])

  const toggleLanguage = useCallback(() => {
    setLanguage((current) => current === 'en' ? 'hi' : 'en')
  }, [])

  const t = useCallback((key) => translations[language][key] || key, [language])
  const value = useMemo(() => ({ language, toggleLanguage, t }), [language, toggleLanguage, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider')
  return context
}
