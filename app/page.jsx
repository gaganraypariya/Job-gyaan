import Link from 'next/link'
import JobSection from '@/components/job-section'
import { getPublishedJobs } from '@/lib/jobs'
import { CATEGORIES, POPULAR_CATEGORIES, STATES } from '@/lib/site'

export const dynamic = 'force-dynamic'

const categoryStyles = {
  railway: 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100',
  banking: 'border-green-200 bg-green-50 text-green-700 hover:bg-green-100',
  police: 'border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100',
  teaching: 'border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100',
  defence: 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100',
}

const featuredCategories = [
  ['Railway Jobs', 'railway'],
  ['Banking Jobs', 'banking'],
  ['Police Jobs', 'police'],
  ['Teaching Jobs', 'teaching'],
  ['Defence Jobs', 'defence'],
]

export default async function Home() {
  const groups = await Promise.all(
    CATEGORIES.map(async (category) => [
      category,
      await getPublishedJobs({ category: category.key, pageSize: 12, includeExpired: false }),
    ]),
  )
  const feeds = Object.fromEntries(groups)
  const featured = await getPublishedJobs({ featured: true, pageSize: 8, includeExpired: false })
  const central = await getPublishedJobs({ search: 'central', pageSize: 8, includeExpired: false })

  const educationLinks = [
    ['10TH', '10th'], ['8TH', '8th'], ['12TH', '12th'], ['Diploma', 'diploma'], ['ITI', 'iti'],
    ['B.Tech / B.E', 'btech'], ['B.Com', 'bcom'], ['Any Graduate', 'graduate'], ['Any Post Graduate', 'post-graduate'],
  ]

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 to-blue-900 px-6 py-10 text-white shadow-lg sm:px-10 sm:py-14">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Government Jobs, Results &amp; Exam Updates
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
            Find the latest central and state government recruitment notifications, results and admit cards.
          </p>
          <form action="/search" className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-xl bg-white p-2 shadow-xl sm:flex-row">
            <input
              name="q"
              placeholder="Search job title, organization or qualification"
              aria-label="Search jobs"
              className="min-w-0 flex-1 rounded-lg border-0 px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="rounded-lg bg-blue-700 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Search Jobs
            </button>
          </form>
        </div>
      </section>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-6">
          {featured.jobs?.length > 0 && <JobSection title="Featured Jobs" href="/latest-jobs?featured=1" jobs={featured.jobs.slice(0, 6)} />}

          <ReferenceSection title="Latest Government Jobs" description="Latest central and state government recruitment notifications with apply online links" href="/latest-jobs" jobs={feeds.job?.jobs || []} />
          <ReferenceSection title="Results" description="Check exam results, merit lists, and cut-off marks for Sarkari Naukri exams" href="/results" jobs={feeds.result?.jobs || []} />
          <ReferenceSection title="Admit Card" description="Download hall tickets and call letters for upcoming government exams" href="/admit-card" jobs={feeds.admit_card?.jobs || []} />
          <ReferenceSection title="Answer Key" description="Check official answer keys and objection dates" href="/answer-key" jobs={feeds.answer_key?.jobs || []} />
          <ReferenceSection title="Syllabus" description="Download exam syllabus and understand the exam pattern" href="/syllabus" jobs={feeds.syllabus?.jobs || []} />
          <ReferenceSection title="Latest Admissions" description="Admission notifications and application updates from public institutions" href="/admission" jobs={feeds.admission?.jobs || []} />

          <JobSection title="Upcoming Government Jobs" href="/upcoming-jobs" jobs={feeds.job?.jobs?.slice(0, 6) || []} />
          <JobSection title="Central Government Jobs" href="/category/central-government" jobs={central.jobs?.slice(0, 6) || []} />

          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-gray-900">Jobs by Education</h2>
              <Link href="/search" className="text-sm font-semibold text-blue-700 hover:text-blue-900">View all</Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {educationLinks.map(([label, slug]) => (
                <Link
                  key={slug}
                  href={`/qualification/${slug}`}
                  className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  {label}
                </Link>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-6">
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-gray-900">Job Categories</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {featuredCategories.map(([label, slug]) => (
                <Link
                  key={slug}
                  href={`/category/${slug}`}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:shadow-sm ${categoryStyles[slug]}`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-gray-900">State Wise Government Jobs</h2>
            <div className="flex flex-wrap gap-2">
              {STATES.map((state) => (
                <Link
                  key={state}
                  href={`/state/${state.toLowerCase().replace(/\s+/g, '-')}`}
                  className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-700 transition-colors hover:bg-blue-600 hover:text-white"
                >
                  {state}
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-gray-900">Popular Categories</h2>
            <div className="flex flex-wrap gap-2">
              {POPULAR_CATEGORIES.map((slug) => (
                <Link
                  key={slug}
                  href={`/category/${slug}`}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium capitalize transition-colors ${categoryStyles[slug] || 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'}`}
                >
                  {slug.replaceAll('-', ' ')}
                </Link>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  )
}

function ReferenceSection({ title, description, href, jobs }) {
  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-blue-950 px-4 py-3">
        <h2 className="text-lg font-bold text-white">{title}</h2>
        <Link href={href} className="shrink-0 text-sm font-semibold text-blue-200 transition-colors hover:text-white">View all</Link>
      </div>
      <div className="bg-white p-4 text-gray-900 sm:p-5">
        {description && <p className="mb-3 text-sm leading-6 text-gray-600">{description}</p>}
        {jobs.length ? (
          <ul className="divide-y divide-gray-100">
            {jobs.slice(0, 8).map((job) => (
              <li key={job.id}>
                <Link href={`/job/${job.slug}`} className="block rounded-lg px-3 py-3 text-sm font-medium text-gray-800 transition-colors hover:bg-blue-50 hover:text-blue-800">
                  {job.title}{job.vacancies ? ` (${job.vacancies} Vacancy)` : ''}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg bg-gray-50 px-4 py-5 text-sm text-gray-500">No updates available right now.</p>
        )}
      </div>
    </section>
  )
}
