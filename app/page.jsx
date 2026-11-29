import Link from 'next/link'
import JobCard from '@/components/job-card'
import JobSection from '@/components/job-section'
import { getPublishedJobs } from '@/lib/jobs'
import { CATEGORIES, POPULAR_CATEGORIES, STATES } from '@/lib/site'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const groups = await Promise.all(CATEGORIES.map(async (category) => [category, await getPublishedJobs({ category: category.key, pageSize: 12, includeExpired: false })]))
  const feeds = Object.fromEntries(groups)
  const featured = await getPublishedJobs({ featured: true, pageSize: 8, includeExpired: false })
  const central = await getPublishedJobs({ search: 'central', pageSize: 8, includeExpired: false })
  
  const educationLinks = [
    ['10TH', '10th'], ['8TH', '8th'], ['12TH', '12th'], ['Diploma', 'diploma'], ['ITI', 'iti'],
    ['B.Tech / B.E', 'btech'], ['B.Com', 'bcom'], ['Any Graduate', 'graduate'], ['Any Post Graduate', 'post-graduate'],
  ]

  return (
    <div className="page-wrap">
      <section className="hero"><h1>Government Jobs, Results &amp; Exam Updates</h1><p>Latest central and state government recruitment notifications, results and admit cards.</p></section>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_300px] gap-5 items-start">
        <div>
          <section className="section-panel compact-panel">
            <form action="/search" className="search-form"><input name="q" placeholder="Search job title, organization or qualification" aria-label="Search jobs"/><button className="primary-button">Search</button></form>
          </section>

          {/* Featured Section ko yahan upar rakha hai taaki highlight ho */}
          {featured.jobs?.length > 0 && <JobSection title="Featured Jobs" href="/latest-jobs?featured=1" jobs={featured.jobs.slice(0, 6)} />}

          <ReferenceSection title="Latest Government Jobs" description="Latest central and state government recruitment notifications with apply online links" href="/latest-jobs" jobs={feeds.job?.jobs || []} />
          <ReferenceSection title="Results" description="Check exam results, merit lists, and cut-off marks for Sarkari Naukri exams" href="/results" jobs={feeds.result?.jobs || []} />
          <ReferenceSection title="Admit Card" description="Download hall tickets and call letters for upcoming government exams" href="/admit-card" jobs={feeds.admit_card?.jobs || []} />
          <ReferenceSection title="Answer Key" description="Check official answer keys and objection dates" href="/answer-key" jobs={feeds.answer_key?.jobs || []} />
          <ReferenceSection title="Syllabus" description="Download exam syllabus and understand the exam pattern" href="/syllabus" jobs={feeds.syllabus?.jobs || []} />
          <ReferenceSection title="Latest Admissions" description="Admission notifications and application updates from public institutions" href="/admission" jobs={feeds.admission?.jobs || []} />

          <JobSection title="Upcoming Government Jobs" href="/upcoming-jobs" jobs={feeds.job?.jobs?.slice(0, 6) || []} />
          <JobSection title="Central Government Jobs" href="/category/central-government" jobs={central.jobs?.slice(0, 6) || []} />

          <section className="reference-panel">
            <h2>Jobs by Education</h2>
            {/* Yahan link update kar diya hai /qualification/ par bhejne ke liye */}
            <ul>
              {educationLinks.map(([label, slug]) => (
                <li key={slug}>
                  <Link href={`/qualification/${slug}`}><b>{label}</b></Link>
                </li>
              ))}
            </ul>
            <div className="reference-view-all"><Link href="/search">View All</Link></div>
          </section>
        </div>

        <aside>
          <div className="sidebar-box"><h2>Job Categories</h2><div className="link-list">{[['Railway Jobs','railway'],['Banking Jobs','banking'],['Police Jobs','police'],['Teaching Jobs','teaching'],['Defence Jobs','defence'],['Central Government','central-government']].map(([name, slug]) => <Link key={slug} href={`/category/${slug}`}>{name}</Link>)}</div></div>
          <div className="sidebar-box"><h2>State Wise Government Jobs</h2><div className="link-list">{STATES.map((state) => <Link key={state} href={`/state/${state.toLowerCase().replace(/\s+/g,'-')}`}>{state}</Link>)}</div></div>
          <div className="sidebar-box"><h2>Popular Categories</h2><div className="grid gap-2">{POPULAR_CATEGORIES.map((slug) => <Link className="text-sm text-blue-700" key={slug} href={`/category/${slug}`}>{slug.split('-').map((word) => word[0].toUpperCase()+word.slice(1)).join(' ')} Jobs →</Link>)}</div></div>
        </aside>
      </div>
    </div>
  )
}

function ReferenceSection({ title, description, href, jobs }) {
  return (
    <section className="reference-panel">
      <h2>{title}</h2>
      {description && <p className="reference-description">{description}</p>}
      {jobs.length ? <ul>{jobs.map((job) => <li key={job.id}><Link href={`/job/${job.slug}`}>{job.title}{job.vacancies ? ` (${job.vacancies} Vacancy)` : ''}</Link></li>)}</ul> : <p className="empty-state">No published updates available right now.</p>}
      <div className="reference-view-all"><Link href={href}>View All</Link></div>
    </section>
  )
            }
