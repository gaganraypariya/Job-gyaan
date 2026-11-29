import Link from 'next/link'
import { notFound } from 'next/navigation'
import ShareButtons from '@/components/share-buttons'
import { getJobBySlug, getPublishedJobs } from '@/lib/jobs'
import { SITE_URL } from '@/lib/site'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const { job } = await getJobBySlug(slug)
  if (!job) return { title: 'Job not found' }

  return {
    title: `${job.title} - ${job.organization || 'Government Job'}`,
    description: `${job.title}${job.vacancies ? ` with ${job.vacancies} vacancies` : ''}. Check eligibility, dates and official notification details.`,
  }
}

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(`${value}T00:00:00`)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

function asList(value) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean)
  return typeof value === 'string' && value.trim() ? [value.trim()] : []
}

function DataTable({ title, rows }) {
  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <h2 className="border-b border-gray-200 bg-blue-900 px-4 py-3 text-lg font-bold text-white">{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[280px] text-left text-sm">
          <tbody className="divide-y divide-gray-200">
            {rows.map(([label, value], index) => (
              <tr key={label} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                <th scope="row" className="w-1/2 px-4 py-3 font-semibold text-gray-700">{label}</th>
                <td className="px-4 py-3 text-gray-700">{value || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default async function JobDetail({ params }) {
  const { slug } = await params
  const { job, error } = await getJobBySlug(slug)
  if (!job) {
    if (error) return <div className="mx-auto max-w-4xl px-4 py-8"><p className="rounded-lg bg-amber-50 p-4 text-amber-900">{error} Configure Supabase and apply the database migration.</p></div>
    notFound()
  }

  const qualifications = asList(job.qualification)
  const tags = asList(job.tags)
  const { jobs: related } = await getPublishedJobs({ category: job.category, pageSize: 4 })
  const canonicalUrl = `${SITE_URL}/job/${job.slug}`
  const jobPosting = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description || `${job.title} — verify all details in the official notification.`,
    datePosted: job.created_at,
    validThrough: job.last_date ? `${job.last_date}T23:59:59` : undefined,
    hiringOrganization: { '@type': 'Organization', name: job.organization || 'See official notification' },
    employmentType: job.job_type,
    url: canonicalUrl,
  }
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Latest Jobs', item: `${SITE_URL}/latest-jobs` },
      { '@type': 'ListItem', position: 3, name: job.title, item: canonicalUrl },
    ],
  }

  const dateRows = [
    ['Application Begin', formatDate(job.start_date)],
    ['Last Date for Apply Online', formatDate(job.last_date)],
    ['Fee Payment Last Date', formatDate(job.fee_payment_last_date)],
    ['Exam Date', formatDate(job.exam_date)],
  ]
  const feeRows = [
    ['General', job.fee_general],
    ['OBC', job.fee_obc],
    ['SC / ST', job.fee_sc],
    ['Female', job.fee_female],
  ]
  const ageRows = [
    ['Min Age', job.age_min != null ? `${job.age_min} years` : '—'],
    ['Max Age', job.age_max != null ? `${job.age_max} years` : '—'],
    ['Age Relaxation', job.age_relaxation || 'As per rules'],
  ]

  return (
    <div className="mx-auto max-w-4xl px-3 py-6 sm:px-6 sm:py-10">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-gray-500">
        <Link href="/" className="transition-colors hover:text-blue-700">Home</Link><span className="mx-2">/</span>
        <Link href="/latest-jobs" className="transition-colors hover:text-blue-700">Latest Jobs</Link><span className="mx-2">/</span>
        <span className="text-gray-700">{job.title}</span>
      </nav>

      <main className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg shadow-gray-900/5">
        <header className="border-b border-gray-200 bg-gradient-to-br from-white to-blue-50/70 p-5 sm:p-8">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-800">{(job.category || 'job').replaceAll('_', ' ')}</span>
            {job.is_featured && <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Featured</span>}
            {job.status && <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize text-gray-700">{job.status}</span>}
          </div>
          <p className="text-sm font-semibold text-blue-800 sm:text-base">{job.organization || 'Organization not specified'}</p>
          <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-gray-950 sm:text-3xl lg:text-4xl">{job.title}</h1>
            {job.vacancies != null && <span className="inline-flex w-fit shrink-0 items-center rounded-lg bg-green-100 px-3 py-2 text-sm font-bold text-green-800">Total Vacancies: {job.vacancies}</span>}
          </div>
          {(qualifications.length > 0 || tags.length > 0) && (
            <div className="mt-4 flex flex-wrap gap-2" aria-label="Job qualifications and tags">
              {qualifications.map((item, index) => <span key={`qualification-${index}`} className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-medium text-blue-800">{item}</span>)}
              {tags.map((tag, index) => <span key={`tag-${index}`} className="rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-medium text-indigo-800">{tag}</span>)}
            </div>
          )}
          <div className="mt-5"><ShareButtons title={job.title} url={canonicalUrl} /></div>
          <div className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-lg border border-gray-200 bg-white/80 px-4 py-3"><span className="text-gray-500">Location</span><p className="mt-0.5 font-semibold text-gray-900">{job.state || job.location || 'Not specified'}</p></div>
            <div className="rounded-lg border border-gray-200 bg-white/80 px-4 py-3"><span className="text-gray-500">Job Type</span><p className="mt-0.5 font-semibold text-gray-900">{job.job_type || 'Not specified'}</p></div>
          </div>
        </header>

        <div className="space-y-6 p-4 sm:p-7">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <DataTable title="Important Dates" rows={dateRows} />
            <DataTable title="Application Fee" rows={feeRows} />
          </div>

          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <h2 className="border-b border-gray-200 bg-blue-900 px-4 py-3 text-lg font-bold text-white">Age Limit</h2>
            <div className="grid grid-cols-1 divide-y divide-gray-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {ageRows.map(([label, value]) => <div key={label} className="bg-gray-50 px-4 py-4 sm:bg-white"><p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</p><p className="mt-1 text-sm font-bold text-gray-900">{value}</p></div>)}
            </div>
          </section>

          {(job.description || job.selection_process || job.application_process) && (
            <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-7">
              <h2 className="mb-5 text-xl font-bold text-gray-900">Job Description</h2>
              {job.description && <div className="prose prose-sm max-w-none break-words text-gray-700 prose-headings:text-gray-900 prose-a:text-blue-700 prose-strong:text-gray-900 sm:prose-base" dangerouslySetInnerHTML={{ __html: job.description }} />}
              {job.selection_process && <section className="mt-6 border-t border-gray-100 pt-5"><h3 className="mb-2 text-lg font-bold text-gray-900">Selection Process</h3><p className="whitespace-pre-line text-sm leading-7 text-gray-700">{job.selection_process}</p></section>}
              {job.application_process && <section className="mt-6 border-t border-gray-100 pt-5"><h3 className="mb-2 text-lg font-bold text-gray-900">How to Apply</h3><p className="whitespace-pre-line text-sm leading-7 text-gray-700">{job.application_process}</p></section>}
            </section>
          )}

          <section className="rounded-xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6">
            <h2 className="text-xl font-bold text-gray-900">Important Links</h2>
            <p className="mt-1 text-sm text-gray-600">Use the official links below and verify details before submitting your application.</p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {job.apply_link ? <a href={job.apply_link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-green-600 px-5 py-3 text-center text-sm font-bold text-white shadow-sm transition-colors hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">Apply Online ↗</a> : <span className="inline-flex min-h-12 items-center justify-center rounded-lg bg-gray-200 px-5 py-3 text-sm font-semibold text-gray-500">Apply link not available</span>}
              {job.notification_link ? <a href={job.notification_link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-blue-700 px-5 py-3 text-center text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">Download Notification ↗</a> : <span className="inline-flex min-h-12 items-center justify-center rounded-lg bg-gray-200 px-5 py-3 text-sm font-semibold text-gray-500">Notification not available</span>}
              {job.official_website ? <a href={job.official_website} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-gray-400 bg-white px-5 py-3 text-center text-sm font-bold text-gray-700 transition-colors hover:border-gray-600 hover:bg-gray-50">Official Website ↗</a> : <a href={job.notification_link || job.apply_link || '#'} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-gray-400 bg-white px-5 py-3 text-center text-sm font-bold text-gray-700 transition-colors hover:border-gray-600 hover:bg-gray-50">Official Website</a>}
            </div>
          </section>

          <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-900">Important: Job Gyaan is an independent information portal. Confirm eligibility, dates, fees and instructions from the official notification before applying.</p>

          {related?.filter((item) => item.id !== job.id).length > 0 && (
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <h2 className="border-b border-gray-200 bg-gray-50 px-4 py-3 text-lg font-bold text-gray-900">Related Updates</h2>
              <ul className="divide-y divide-gray-100">{related.filter((item) => item.id !== job.id).map((item) => <li key={item.id}><Link href={`/job/${item.slug}`} className="block px-4 py-3 text-sm font-medium text-blue-800 transition-colors hover:bg-blue-50">{item.title}</Link></li>)}</ul>
            </section>
          )}
        </div>
      </main>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPosting).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }} />
    </div>
  )
}
