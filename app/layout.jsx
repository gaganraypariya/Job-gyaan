import './globals.css'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import BackToTop from '@/components/back-to-top'
import { SITE_URL } from '@/lib/site'

export const metadata = {
  metadataBase: new URL(SITE_URL), 
  title: { default: 'Job Gyaan | Latest Government Jobs, Results & Admit Cards', template: '%s | Job Gyaan' },
  description: 'Find the latest government job notifications, exam results, admit cards, answer keys, syllabus and admissions. Always verify details on official notices.',
  openGraph: { siteName: 'Job Gyaan', type: 'website', locale: 'en_IN' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main className="min-h-[65vh]">{children}</main>
        <footer className="mt-12 border-t bg-white">
          <div className="max-w-7xl mx-auto px-4 py-8 text-sm text-gray-600 flex flex-col sm:flex-row justify-between gap-5">
            <div>
              <b className="text-blue-900">Job Gyaan</b>
              <p className="mt-1 text-xs">Independent information portal. Verify every detail with the official notification.</p>
            </div>
            <nav aria-label="Legal and information" className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/about" className="hover:text-blue-700">About</Link>
              <Link href="/privacy-policy" className="hover:text-blue-700">Privacy Policy</Link>
              <Link href="/disclaimer" className="hover:text-blue-700">Disclaimer</Link>
            </nav>
          </div>
        </footer>
        <BackToTop />
      </body>
    </html>
  )
}
