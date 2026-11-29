import './globals.css'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import BackToTop from '@/components/back-to-top'
import ThemeProvider from '@/components/theme-provider'
import { LanguageProvider } from '@/lib/language-context'
import { SITE_URL } from '@/lib/site'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Fast Job Alert | Latest Government Jobs, Results & Admit Cards', template: '%s | Fast Job Alert' },
  description: 'Find the latest government job notifications, exam results, admit cards, answer keys, syllabus and admissions on Fast Job Alert. Always verify details on official notices.',
  openGraph: { siteName: 'Fast Job Alert', type: 'website', locale: 'en_IN' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <LanguageProvider>
            <SiteHeader />
            <main className="min-h-[65vh]">{children}</main>
            <footer className="mt-12 border-t border-gray-200 bg-white text-gray-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300">
              <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-4 py-8 text-sm sm:flex-row">
                <div>
                  <b className="text-blue-900 dark:text-blue-300">Fast Job Alert</b>
                  <p className="mt-1 text-xs">Independent information portal. Verify every detail with the official notification.</p>
                </div>
                <nav aria-label="Legal and information" className="flex flex-wrap gap-x-5 gap-y-2">
                  <Link href="/about" className="text-gray-600 transition-colors hover:text-blue-700 dark:text-gray-400 dark:hover:text-white">About</Link>
                  <Link href="/privacy-policy" className="text-gray-600 transition-colors hover:text-blue-700 dark:text-gray-400 dark:hover:text-white">Privacy Policy</Link>
                  <Link href="/disclaimer" className="text-gray-600 transition-colors hover:text-blue-700 dark:text-gray-400 dark:hover:text-white">Disclaimer</Link>
                  <Link href="/contact" className="text-gray-600 transition-colors hover:text-blue-700 dark:text-gray-400 dark:hover:text-white">Contact Us</Link>
                </nav>
              </div>
            </footer>
            <BackToTop />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
