import Link from 'next/link'
import { getPublishedJobs } from '@/lib/jobs'
import JobCard from '@/components/job-card'

export default async function ListingPage({ title, description, category, searchParams, state, term, featured }) {
  const params = await searchParams
  const page = Math.max(1, Number(params?.page) || 1)
  const result = await getPublishedJobs({ category, search: term || params?.q, state, page, featured: featured || params?.featured === '1', pageSize: 15 })
  const pages = Math.ceil(result.count / 15)
  return <div className="page-wrap">
    <div className="hero"><h1>{title}</h1><p>{description || 'Browse verified listings and check official notices for complete details.'}</p></div>
    <div className="grid lg:grid-cols-[minmax(0,1fr)_260px] gap-5 items-start">
      <section className="section-panel"><div className="section-heading"><h2>{title} {result.count ? `(${result.count})` : ''}</h2></div>
        {result.error && <p className="empty-state">{result.error} Configure Supabase and apply the database migration.</p>}
        {!result.error && result.jobs.length === 0 && <p className="empty-state">No published listings found. Please check back for updates.</p>}
        <div className="grid gap-3">{result.jobs.map((job) => <JobCard key={job.id} job={job}/>)}</div>
        {pages > 1 && <nav className="pagination" aria-label="Pagination">{page > 1 && <Link href={`?page=${page-1}`}>← Previous</Link>}<span className="current">{page} / {pages}</span>{page < pages && <Link href={`?page=${page+1}`}>Next →</Link>}</nav>}
      </section>
      <aside className="sidebar-box"><h2>Filter listings</h2><form action="/search" className="grid gap-2"><input className="admin-input" name="q" placeholder="Keyword" defaultValue={term || params?.q || ''}/><button className="primary-button">Search</button></form><p className="text-xs leading-5 text-gray-500 mt-4">Expired opportunities may remain available for reference. Always verify dates and conditions with the official notice.</p></aside>
    </div>
  </div>
}
