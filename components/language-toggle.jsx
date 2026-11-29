'use client'

import { useLanguage } from '@/lib/language-context'

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage()
  const nextLanguage = language === 'en' ? 'HI' : 'EN'

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={`Switch language to ${nextLanguage === 'HI' ? 'Hindi' : 'English'}`}
      className="inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-gray-200 px-3 text-xs font-bold tracking-wide text-gray-700 transition-all duration-300 hover:rotate-12 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
    >
      {nextLanguage}
    </button>
  )
}
