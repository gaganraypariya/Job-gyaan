import Link from 'next/link'
import { notFound } from 'next/navigation'
import JobCard from '@/components/job-card'
import { supabase } from '@/lib/supabase'

export const revalidate = 3600

export default async function FilterPage({ params }) {
  const { type: rawType, value: rawValue } = await params
  const type = decodeURIComponent(rawType).toLowerCase()
  const value = decodeURIComponent(rawValue)
  const column = type === 'tag' || type === 'tags' ? 'tags' : type === 'qualification' ? 'qualification' : null

  if (!column || !value.trim()) notFound()

  const { data: jobs, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('status', 'published')
    .contains(column, [value])
    .order('created_at', { ascending: false })

  const title = `${value} ${column === 'tags' ? 'Jobs' : 'Qualification Jobs'}`

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-gray-500"><Link href="/" className="hover:text-blue-700">Home</Link><span className="mx-2">/</span><span>{title}</span></nav>
      <header className="mb-6 border-b border-gray-200 pb-4"><h1 className="text-2xl font-bold text-blue-900">{title}</h1><p className="mt-1 text-sm text-gray-500">Browse published opportunities matching {value}.</p></header>
      {error && <p className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">Unable to load jobs right now.</p>}
      <div className="grid gap-4">{jobs?.map((job) => <JobCard key={job.id} job={job} />)}</div>
      {!error && !jobs?.length && <p className="rounded-xl border border-gray-100 bg-white p-8 text-center text-gray-500 shadow-sm">No jobs found for {value}.</p>}
    </main>
  )
}
