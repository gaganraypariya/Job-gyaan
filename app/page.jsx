import Link from 'next/link'
import JobSection from '@/components/job-section'
import { getPublishedJobs } from '@/lib/jobs'
import { CATEGORIES, POPULAR_CATEGORIES, STATES } from '@/lib/site'

export const dynamic = 'force-dynamic'
export default async function Home() {
  const groups = await Promise.all(CATEGORIES.map(async (category) => [category, await getPublishedJobs({ category: category.key, pageSize: 4, includeExpired: false })]))
  const feeds = Object.fromEntries(groups)
  const featured = await getPublishedJobs({ featured: true, pageSize: 4, includeExpired: false })
  const central = await getPublishedJobs({ search: 'central', pageSize: 4, includeExpired: false })
  const upcoming = await getPublishedJobs({ category: 'job', pageSize: 4, includeExpired: false })
  const directory = [
    ['Railway Jobs', 'railway'], ['Banking Jobs', 'banking'], ['Police Jobs', 'police'], ['Teaching Jobs', 'teaching'], ['Defence Jobs', 'defence'], ['Central Government Jobs', 'central-government'],
  ]
  return <div className="page-wrap">
    <section className="hero"><h1>Government Jobs, Results &amp; Exam Updates</h1><p>Explore the latest public-sector opportunities and exam updates. Always confirm eligibility and dates from the official notification.</p></section>
    <div className="grid lg:grid-cols-[minmax(0,1fr)_300px] gap-5 items-start">
      <div>
        <section className="section-panel"><div className="section-heading"><h2>Search Government Jobs</h2></div><form action="/search" className="search-form"><input name="q" placeholder="Title, organization, qualification, state or category" aria-label="Search jobs"/><button className="primary-button">Search</button></form></section>
        <JobSection title="Featured Jobs" href="/latest-jobs?featured=1" jobs={featured.jobs}/>
        {CATEGORIES.map((category) => <JobSection key={category.key} title={category.label} href={category.href} jobs={feeds[category].jobs}/>) }
        <JobSection title="Upcoming Government Jobs" href="/latest-jobs" jobs={upcoming.jobs}/>
        <JobSection title="Central Government Jobs" href="/category/central-government" jobs={central.jobs}/>
        <JobSection title="Latest Updates" href="/latest-jobs" jobs={[...feeds.job.jobs, ...feeds.result.jobs].slice(0, 5)}/>
      </div>
      <aside>
        <div className="sidebar-box"><h2>Browse by Department</h2><div className="link-list">{directory.map(([name, slug]) => <Link key={slug} href={`/category/${slug}`}>{name}</Link>)}</div></div>
        <div className="sidebar-box"><h2>State Wise Government Jobs</h2><div className="link-list">{STATES.slice(0, 18).map((state) => <Link key={state} href={`/state/${state.toLowerCase().replace(/\s+/g, '-')}`}>{state}</Link>)}</div><Link className="mt-3 block text-xs text-blue-700" href="/state/uttar-pradesh">Browse state jobs →</Link></div>
        <div className="sidebar-box"><h2>Popular Categories</h2><div className="grid gap-2">{POPULAR_CATEGORIES.map((slug) => <Link className="text-sm text-blue-700" key={slug} href={`/category/${slug}`}>{slug.split('-').map((word) => word[0].toUpperCase()+word.slice(1)).join(' ')} Jobs →</Link>)}</div></div>
      </aside>
    </div>
  </div>
}
