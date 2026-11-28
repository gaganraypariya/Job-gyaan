import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Job Gyaan',
  description: 'Latest Sarkari job notifications, results, admit cards, answer keys, and syllabus updates.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        <header className="bg-white border-b sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-blue-700">Job Gyaan</Link>
            <nav aria-label="Main navigation" className="flex gap-4 text-sm text-gray-600">
              <Link href="/">Home</Link>
              <Link href="/admin">Admin</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-white border-t mt-12 py-6 text-center text-xs text-gray-500">
          Private website — official notification zaroor check karein.
        </footer>
      </body>
    </html>
  )
}
