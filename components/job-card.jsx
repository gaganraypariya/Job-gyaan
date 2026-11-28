import Link from 'next/link'
import { CATEGORY_LABELS } from '@/lib/site'

function closingSoon(date) {
  if (!date) return false
  const days = (new Date(`${date}T23:59:59`).getTime() - Date.now()) / 86400000
  return days >= 0 && days <= 7
}
export default function JobCard({ job }) {
  const expired = job.last_date && new Date(`${job.last_date}T23:59:59`) < new Date()
  return <article className="job-card">
    <div className="flex flex-wrap items-center gap-2 mb-2"><span className="tag">{CATEGORY_LABELS[job.category] || job.category}</span>{job.is_featured && <span className="tag tag-gold">Featured</span>}{closingSoon(job.last_date) && <span className="tag tag-red">Closing Soon</span>}{expired && <span className="tag tag-gray">Closed</span>}</div>
    <Link href={`/job/${job.slug}`} className="text-[17px] font-bold text-blue-900 hover:text-blue-700 leading-snug">{job.title}</Link>
    <p className="mt-1 text-sm font-medium text-gray-700">{job.organization || 'Organization not specified'}</p>
    <div className="mt-3 grid grid-cols-2 gap-y-2 text-xs text-gray-600 sm:grid-cols-4">
      <span><b>Posts:</b> {job.vacancies ?? '—'}</span><span><b>Qualification:</b> {job.qualification || '—'}</span><span><b>State:</b> {job.state || job.location || '—'}</span><span><b>Last date:</b> {job.last_date || '—'}</span>
    </div>
    <div className="mt-4 border-t pt-3 flex justify-between items-center"><span className="text-xs text-gray-500">Updated {job.updated_at ? new Date(job.updated_at).toLocaleDateString('en-IN') : 'recently'}</span><Link className="text-sm font-semibold text-blue-700 hover:underline" href={`/job/${job.slug}`}>View Details →</Link></div>
  </article>
}
