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

function Detail({ label, value }) {
  if (value === null || value === undefined || value === '') return null
  return <div className="flex justify-between gap-4 border-b border-gray-100 px-4 py-3 last:border-0"><dt className="text-sm text-gray-600">{label}</dt><dd className="text-right text-sm font-medium text-gray-900">{value}</dd></div>
}

function InfoBox({ title, children, id }) {
  return <section id={id} className="scroll-mt-24 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
    <h2 className="border-b border-gray-200 bg-blue-50 px-5 py-3 text-lg font-bold text-blue-950">{title}</h2>
    {children}
  </section>
}

export default async function JobDetail({ params }) {
  const { slug } = await params
  const { job, error } = await getJobBySlug(slug)
  if (!job) {
    if (error) return <div className="mx-auto max-w-6xl px-4 py-8"><p className="rounded-lg bg-amber-50 p-4 text-amber-900">{error} Configure Supabase and apply the database migration.</p></div>
    notFound()
  }

  const { jobs: related } = await getPublishedJobs({ category: job.category, pageSize: 3 })
  const canonicalUrl = `${SITE_URL}/job/${job.slug}`
  const jobPosting = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description || `${job.title} �� verify all details in the official notification.`,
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-gray-500">
        <Link href="/" className="hover:text-blue-700">Home</Link><span className="mx-2">/</span>
        <Link href="/latest-jobs" className="hover:text-blue-700">Latest Jobs</Link><span className="mx-2">/</span>
        <span className="text-gray-700">{job.title}</span>
      </nav>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <main className="min-w-0 space-y-6">
          <header className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">{(job.category || 'job').replaceAll('_', ' ')}</span>
              {job.is_featured && <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">Featured</span>}
              {job.status && <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize text-gray-600">{job.status}</span>}
            </div>
            <p className="text-sm font-semibold text-blue-800">{job.organization || 'Organization not specified'}</p>
            <h1 className="mt-1 text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">{job.title}</h1>
            <ShareButtons title={job.title} url={canonicalUrl} />
            <dl className="mt-6 grid gap-2 rounded-xl bg-gray-50 p-4 sm:grid-cols-2">
              <Detail label="Qualification" value={job.qualification} />
              <Detail label="Location" value={job.state || job.location} />
              <Detail label="Total vacancies" value={job.vacancies} />
              <Detail label="Job type" value={job.job_type} />
            </dl>
          </header>

          <div className="grid gap-5 md:grid-cols-2">
            <InfoBox title="Important Dates" id="important-dates">
              <dl className="divide-y divide-gray-100">
                <Detail label="Application Start Date" value={formatDate(job.start_date)} />
                <Detail label="Last Date to Apply" value={formatDate(job.last_date)} />
              </dl>
            </InfoBox>
            <InfoBox title="Application Fee" id="application-fee">
              <dl className="divide-y divide-gray-100">
                <Detail label="General" value={job.fee_general} />
                <Detail label="OBC" value={job.fee_obc} />
                <Detail label="SC / ST" value={job.fee_sc} />
              </dl>
            </InfoBox>
          </div>

          {(job.description || job.selection_process || job.application_process) && (
            <InfoBox title="Job Details" id="job-details">
              <div className="space-y-6 p-5 sm:p-6">
                {job.description && <div className="prose prose-sm max-w-none prose-headings:text-blue-950 prose-a:text-blue-700" dangerouslySetInnerHTML={{ __html: job.description }} />}
                {job.selection_process && <section id="selection-process" className="scroll-mt-24"><h3 className="mb-2 text-base font-bold text-gray-900">Selection Process</h3><p className="whitespace-pre-line text-sm leading-7 text-gray-700">{job.selection_process}</p></section>}
                {job.application_process && <section id="application-process" className="scroll-mt-24"><h3 className="mb-2 text-base font-bold text-gray-900">How to Apply</h3><p className="whitespace-pre-line text-sm leading-7 text-gray-700">{job.application_process}</p></section>}
              </div>
            </InfoBox>
          )}

          {job.notification_link && (
            <InfoBox title="Official Notification" id="notification">
              <div className="p-5"><a href={job.notification_link} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg border border-blue-700 px-5 py-3 font-semibold text-blue-700 transition-colors hover:bg-blue-50">Download Notification ↗</a></div>
            </InfoBox>
          )}

          <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-900">Important: Job Gyaan is an independent information portal. Confirm eligibility, dates, fees and instructions from the official notification before applying.</p>

          {related?.length > 0 && (
            <InfoBox title="Related Updates" id="related-jobs">
              <ul className="divide-y divide-gray-100">
                {related.filter((item) => item.id !== job.id).map((item) => <li key={item.id}><Link href={`/job/${item.slug}`} className="block px-5 py-3 text-sm font-medium text-blue-800 hover:bg-blue-50">{item.title}</Link></li>)}
              </ul>
            </InfoBox>
          )}
        </main>

        <aside className="lg:sticky lg:top-6">
          <div className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Quick Actions</h2>
            {job.apply_link ? (
              <a href={job.apply_link} target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-green-600 px-6 py-3 text-center font-bold text-white transition-colors hover:bg-green-700">Apply Online ↗</a>
            ) : <p className="rounded-lg bg-gray-100 px-4 py-3 text-center text-sm text-gray-600">Apply link not available</p>}
            {job.notification_link && <a href={job.notification_link} target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-blue-700 px-5 py-3 text-center font-semibold text-blue-700 transition-colors hover:bg-blue-50">Download Notification ↗</a>}

            <div className="border-t border-gray-100 pt-4">
              <h3 className="mb-3 text-sm font-bold text-gray-900">Quick Links</h3>
              <nav className="grid gap-2 text-sm">
                <a href="#important-dates" className="rounded-md px-2 py-1.5 text-gray-600 hover:bg-blue-50 hover:text-blue-700">Important Dates</a>
                <a href="#application-fee" className="rounded-md px-2 py-1.5 text-gray-600 hover:bg-blue-50 hover:text-blue-700">Application Fee</a>
                {job.description && <a href="#job-details" className="rounded-md px-2 py-1.5 text-gray-600 hover:bg-blue-50 hover:text-blue-700">Job Details</a>}
                {job.selection_process && <a href="#selection-process" className="rounded-md px-2 py-1.5 text-gray-600 hover:bg-blue-50 hover:text-blue-700">Selection Process</a>}
                {job.application_process && <a href="#application-process" className="rounded-md px-2 py-1.5 text-gray-600 hover:bg-blue-50 hover:text-blue-700">How to Apply</a>}
              </nav>
            </div>
          </div>
        </aside>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPosting).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }} />
    </div>
  )
}
