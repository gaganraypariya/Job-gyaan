import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'

export default async function JobDetail({ params }) {
  const { slug } = await params
  if (!supabase) notFound()
  const { data: job, error } = await supabase.from('jobs').select('*').eq('slug', slug).maybeSingle()
  if (error || !job) notFound()

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <article className="bg-white rounded-xl border p-6">
        <p className="text-sm text-blue-600 font-medium">{job.organization}</p>
        <h1 className="text-2xl font-bold mt-1">{job.title}</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-sm">
          <Info label="Vacancies" value={job.vacancies} />
          <Info label="Location" value={job.location} />
          <Info label="Qualification" value={job.qualification} />
          <Info label="Age" value={job.age_min != null && job.age_max != null ? `${job.age_min}–${job.age_max} yrs` : null} />
        </div>
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <Box title="Important Dates"><Row label="Start Date" value={job.start_date} /><Row label="Last Date" value={job.last_date} /></Box>
          <Box title="Application Fee"><Row label="General" value={job.fee_general} /><Row label="OBC" value={job.fee_obc} /><Row label="SC/ST" value={job.fee_sc} /></Box>
        </div>
        {job.description && <div className="mt-6 whitespace-pre-wrap text-sm leading-6">{job.description}</div>}
        <div className="mt-8 flex flex-wrap gap-3">
          {job.apply_link && <a href={job.apply_link} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-blue-700 text-white rounded-lg font-medium">Apply Online</a>}
          {job.notification_link && <a href={job.notification_link} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 border rounded-lg font-medium">Notification PDF</a>}
        </div>
        <p className="mt-6 text-xs text-gray-500">⚠️ Ye private website hai. Official notification zaroor check karein.</p>
      </article>
    </div>
  )
}

function Info({ label, value }) {
  return <div><p className="text-gray-500 text-xs">{label}</p><p className="font-semibold">{value ?? '—'}</p></div>
}
function Box({ title, children }) {
  return <div className="border rounded-lg p-4"><h2 className="font-semibold mb-2">{title}</h2>{children}</div>
}
function Row({ label, value }) {
  return <div className="flex justify-between text-sm py-1"><span className="text-gray-500">{label}</span><span>{value || '—'}</span></div>
}
