import Link from 'next/link'
import { CATEGORY_LABELS } from '@/lib/site'

function isNewJob(createdAt) {
  if (!createdAt) return false
  const createdTime = new Date(createdAt).getTime()
  if (Number.isNaN(createdTime)) return false
  const age = Date.now() - createdTime
  return age >= 0 && age < 3 * 24 * 60 * 60 * 1000
}

function formatDate(date) {
  if (!date) return null
  const parsedDate = new Date(`${date}T00:00:00`)
  if (Number.isNaN(parsedDate.getTime())) return date
  return parsedDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function JobCard({ job }) {
  const expired = job.last_date && new Date(`${job.last_date}T23:59:59`) < new Date()
  const newJob = isNewJob(job.created_at)

  return (
    <Link
      href={`/job/${job.slug}`}
      className="group block rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
    >
      <article>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                {job.organization || 'Organization not specified'}
              </span>
              <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                {CATEGORY_LABELS[job.category] || job.category}
              </span>
              {job.is_featured && (
                <span className="rounded-md bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">Featured</span>
              )}
              {newJob && (
                <span className="rounded-md bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">New</span>
              )}
            </div>

            <h3 className="text-base font-bold leading-snug text-gray-800 transition-colors group-hover:text-blue-700 sm:text-lg">
              {job.title}
            </h3>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-600 sm:text-sm">
              <span>📍 {job.state || job.location || 'Location not specified'}</span>
              <span>🎓 {job.qualification || 'Qualification not specified'}</span>
              {job.vacancies != null && <span>👥 {job.vacancies} posts</span>}
            </div>
          </div>

          <div className="flex shrink-0 flex-row items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
            <span className="text-xs font-medium text-gray-500">Last Date</span>
            <span className={`rounded-lg px-3 py-1.5 text-xs font-bold sm:text-sm ${expired ? 'bg-gray-100 text-gray-600' : 'bg-red-50 text-red-700'}`}>
              {formatDate(job.last_date) || '—'}
            </span>
          </div>
        </div>

        <div className="mt-4 border-t border-gray-100 pt-3 text-xs text-gray-500">
          {job.updated_at ? `Updated ${new Date(job.updated_at).toLocaleDateString('en-IN')}` : 'View job details'}
        </div>
      </article>
    </Link>
  )
}
