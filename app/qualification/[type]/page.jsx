import JobCard from '@/components/job-card'
import { supabase } from '@/lib/supabase'

export const revalidate = 0

export default async function QualificationPage({ params }) {
  const { type: rawType } = await params
  const type = decodeURIComponent(rawType)

  const { data: jobs, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('category', 'job')
    .eq('status', 'published')
    .ilike('qualification', `%${type}%`)
    .order('created_at', { ascending: false })

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold capitalize text-blue-900">
          {type} Pass Government Jobs
        </h1>
        <p className="mt-1 text-sm text-gray-500">Find the latest government jobs for {type} pass candidates.</p>
      </div>

      {error && <p className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">Unable to load jobs right now.</p>}
      <div className="grid gap-4">
        {jobs?.map((job) => <JobCard key={job.id} job={job} />)}
      </div>
      {!error && !jobs?.length && (
        <p className="rounded-xl border border-gray-100 bg-white p-8 text-center text-gray-500 shadow-sm">
          No jobs found for {type} qualification.
        </p>
      )}
    </div>
  )
}
