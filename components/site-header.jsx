'use client'

import Link from 'next/link'
import { useState } from 'react'
import { CATEGORIES } from '@/lib/site'

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <div className="max-w-7xl mx-auto px-4">
      <div className="h-[68px] flex items-center justify-between gap-4">
        <Link href="/" className="brand" aria-label="Job Gyaan home"><span className="brand-mark">JG</span><span>Job <b>Gyaan</b><small>CAREER &amp; EXAM UPDATES</small></span></Link>
        <form action="/search" className="hidden md:flex search-box"><input name="q" placeholder="Search jobs, exams, qualification…" aria-label="Search jobs"/><button aria-label="Search">⌕</button></form>
        <button className="menu-button md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? '✕' : '☰'}</button>
      </div>
      <nav className={`${open ? 'block' : 'hidden'} md:block border-t border-gray-100`} aria-label="Main navigation"><div className="nav-links"><Link href="/">Home</Link>{CATEGORIES.map((item) => <Link key={item.key} href={item.href}>{item.label}</Link>)}<Link href="/search" className="md:hidden">Search Jobs</Link></div></nav>
    </div>
  </header>
}
