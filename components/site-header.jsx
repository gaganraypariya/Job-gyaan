'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { CATEGORIES } from '@/lib/site'
import LanguageToggle from '@/components/language-toggle'
import ThemeToggle from '@/components/theme-toggle'
import { useLanguage } from '@/lib/language-context'

const navLinkClass = 'group relative inline-flex items-center py-3 text-sm font-medium text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-300'

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 text-gray-900 shadow-sm backdrop-blur-md transition-all duration-300 dark:border-gray-800 dark:bg-gray-950/80 dark:text-white">
      <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[68px] items-center justify-between gap-4">
          <Link href="/" className="group inline-flex min-w-0 items-center gap-2.5 transition-transform duration-300 ease-in-out hover:scale-105" aria-label="Job Gyaan home" onClick={() => setOpen(false)}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-indigo-600 text-sm font-extrabold text-white shadow-md shadow-blue-900/20 transition-transform duration-300 group-hover:rotate-[-4deg]">JG</span>
            <span className="flex flex-col leading-tight">
              <span className="text-lg font-extrabold tracking-tight"><span className="bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-300">Job Gyaan</span></span>
              <span className="mt-0.5 text-[9px] font-semibold tracking-[0.16em] text-gray-500 dark:text-gray-400">CAREER &amp; EXAM UPDATES</span>
            </span>
          </Link>

          <form action="/search" className="hidden max-w-sm flex-1 items-center rounded-full border border-gray-200 bg-white/70 px-4 py-2 transition-all duration-300 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-500/15 md:flex dark:border-gray-700 dark:bg-gray-900/70">
            <input name="q" placeholder="Search jobs, exams, qualification…" aria-label={t('Search')} className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400 dark:text-white dark:placeholder:text-gray-500" />
            <button type="submit" aria-label={t('Search')} className="ml-2 text-lg leading-none text-blue-700 transition-transform hover:scale-110 dark:text-blue-300">⌕</button>
          </form>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition-all duration-300 hover:rotate-12 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 md:hidden dark:text-gray-200 dark:hover:bg-gray-800"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? 'Close navigation' : 'Open navigation'}
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div className={`origin-top-right overflow-hidden transition-[max-height,opacity,transform] ease-out duration-200 md:max-h-none md:translate-y-0 md:overflow-visible md:opacity-100 ${open ? 'max-h-96 translate-y-0 opacity-100' : 'max-h-0 -translate-y-2 opacity-0'}`}>
          <nav aria-label="Main navigation" className="border-t border-gray-200/80 dark:border-gray-800">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 py-1 max-md:grid max-md:grid-cols-2 max-md:gap-x-4 max-md:py-2">
              <Link href="/" className={navLinkClass} onClick={() => setOpen(false)}>{t('Home')}<span className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-blue-600 transition-all duration-300 group-hover:w-full dark:bg-blue-400" /></Link>
              {CATEGORIES.map((item) => (
                <Link key={item.key} href={item.href} className={navLinkClass} onClick={() => setOpen(false)}>
                  {t(item.label)}
                  <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-blue-600 transition-all duration-300 group-hover:w-full dark:bg-blue-400" />
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
