import Link from 'next/link'
import JobCard from '@/components/job-card'

export default function JobSection({ title, href, jobs = [], empty = 'New updates will appear here as soon as they are published.' }) {
  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 bg-blue-950 px-4 py-3">
        <h2 className="text-lg font-bold text-white">{title}</h2>
        {href && <Link href={href} className="shrink-0 text-sm font-medium text-blue-200 transition-colors hover:text-white">View all →</Link>}
      </div>
      <div className="bg-white p-4 text-gray-900 sm:p-5">
        {jobs.length ? <div className="grid gap-3">{jobs.map((job) => <JobCard key={job.id} job={job} />)}</div> : <p className="rounded-lg bg-gray-50 px-4 py-5 text-sm text-gray-600">{empty}</p>}
      </div>
    </section>
  )
}
