import Link from 'next/link'
import JobCard from '@/components/job-card'

export default function JobSection({ title, href, jobs = [], empty = 'New updates will appear here as soon as they are published.' }) {
  return <section className="section-panel">
    <div className="section-heading"><h2>{title}</h2>{href && <Link href={href}>View all →</Link>}</div>
    {jobs.length ? <div className="grid gap-3">{jobs.map((job) => <JobCard key={job.id} job={job} />)}</div> : <p className="empty-state">{empty}</p>}
  </section>
}
