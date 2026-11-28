import Link from 'next/link'
import { supabase } from '@/lib/supabase'

const TABS = [
  { key: 'job', label: 'Latest Jobs' },
  { key: 'result', label: 'Results' },
  { key: 'admit_card', label: 'Admit Card' },
  { key: 'answer_key', label: 'Answer Key' },
  { key: 'syllabus', label: 'Syllabus' },
]
const CATEGORIES = new Set(TABS.map((tab) => tab.key))
export const revalidate = 0

export default async function Home({ searchParams }) {
  const query = await searchParams
  const requestedTab = query?.tab || 'job'
  const active = CATEGORIES.has(requestedTab) ? requestedTab : 'job'
  const { data: jobs, error } = supabase
    ? await supabase.from('jobs').select('*').eq('category', active).order('created_at', { ascending: false }).limit(50)
    : { data: null, error: null }

  return (
    <div>
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-12">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h1 className="text-3xl font-bold mb-2">Latest Sarkari Naukri, Results &amp; Admit Cards</h1>
          <p className="text-blue-100">Fast, clean, updated daily.</p>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 mt-6">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {TABS.map((tab) => (
            <Link key={tab.key} href={`/?tab=${tab.key}`} aria-current={active === tab.key ? 'page' : undefined}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${active === tab.key ? 'bg-blue-700 text-white' : 'bg-white border text-gray-700'}`}>
              {tab.label}
            </Link>
          ))}
        </div>
      </div>
      <section className="max-w-6xl mx-auto px-4 mt-6 pb-16">
        <div className="bg-white rounded-xl border divide-y">
          {!supabase && <p className="p-8 text-center text-gray-600">Supabase is not configured. Add the required environment variables to load job listings.</p>}
          {error && <p className="p-8 text-center text-red-700">Could not load listings. Please try again later.</p>}
          {jobs?.map((job) => (
            <Link key={job.id} href={`/job/${job.slug}`} className="block p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <p className="text-xs text-blue-600 font-medium">{job.organization}</p>
                  <h2 className="font-semibold">{job.title}</h2>
                  <div className="flex flex-wrap gap-3 text-xs text-gray-500 mt-1">
                    <span>📍 {job.location || '—'}</span><span>🎓 {job.qualification || '—'}</span><span>👥 {job.vacancies ?? '—'} posts</span>
                  </div>
                </div>
                <div className="text-right text-xs text-gray-500 shrink-0">
                  <p>Last Date</p><p className="font-semibold text-red-600">{job.last_date || '—'}</p>
                </div>
              </div>
            </Link>
          ))}
          {supabase && !error && !jobs?.length && <p className="p-8 text-center text-gray-500">Is category me abhi koi entry nahi hai.</p>}
        </div>
      </section>
    </div>
  )
}
