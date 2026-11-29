'use client'

import Link from 'next/link'
import { useState } from 'react'
import { CATEGORIES } from '@/lib/site'
import LanguageToggle from '@/components/language-toggle'
import ThemeToggle from '@/components/theme-toggle'
import { useLanguage } from '@/lib/language-context'

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <header className="site-header border-b border-transparent dark:border-gray-700 dark:bg-gray-900 dark:text-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-[68px] items-center justify-between gap-4">
          <Link href="/" className="brand dark:text-blue-200" aria-label="Job Gyaan home">
            <span className="brand-mark">JG</span>
            <span>Job <b>Gyaan</b><small>CAREER &amp; EXAM UPDATES</small></span>
          </Link>
          <form action="/search" className="search-box hidden md:flex dark:border-gray-700 dark:bg-gray-800">
            <input name="q" placeholder="Search jobs, exams, qualification…" aria-label={t('Search')} className="dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-400" />
            <button aria-label={t('Search')} className="dark:bg-gray-700 dark:text-white">⌕</button>
          </form>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <button
              className="menu-button dark:border-gray-700 dark:text-white md:hidden"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label="Toggle navigation"
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>
        <nav className={`${open ? 'block' : 'hidden'} border-t border-gray-100 dark:border-gray-700 md:block`} aria-label="Main navigation">
          <div className="nav-links">
            <Link href="/" className="dark:text-gray-200 dark:hover:text-blue-300">{t('Home')}</Link>
            {CATEGORIES.map((item) => <Link key={item.key} href={item.href} className="dark:text-gray-200 dark:hover:text-blue-300">{t(item.label)}</Link>)}
          </div>
        </nav>
      </div>
    </header>
  )
}
