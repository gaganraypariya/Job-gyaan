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
    <header className="site-header">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-[68px] items-center justify-between gap-4">
          <Link href="/" className="brand" aria-label="Job Gyaan home">
            <span className="brand-mark">JG</span>
            <span>Job <b>Gyaan</b><small>CAREER &amp; EXAM UPDATES</small></span>
          </Link>
          <form action="/search" className="search-box hidden md:flex">
            <input name="q" placeholder="Search jobs, exams, qualification…" aria-label={t('Search')} />
            <button aria-label={t('Search')}>⌕</button>
          </form>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <button
              className="menu-button md:hidden"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label="Toggle navigation"
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>
        <nav className={`${open ? 'block' : 'hidden'} border-t border-gray-100 md:block`} aria-label="Main navigation">
          <div className="nav-links">
            <Link href="/">{t('Home')}</Link>
            {CATEGORIES.map((item) => <Link key={item.key} href={item.href}>{t(item.label)}</Link>)}
          </div>
        </nav>
      </div>
    </header>
  )
}
