import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'

export default async function JobDetail({ params }) {
  const { slug } = await params
  const { data: job } = await supabase.from('jobs').select('*').eq('slug', slug).single()
  if (!job) notFound()

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl border p-6">
        <p className="text-sm text-blue-600 font-medium">{job.organization}</p>
        <h1 className="text-2xl font-bold mt-1">{job.title}</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-sm">
          <Info label="Vacancies" value={job.vacancies} />
          <Info label="Location" value={job.location} />
          <Info label="Qualification" value={job.qualification} />
          <Info label="Age" value={job.age_min && job.age_max ? `${job.age_min}–${job.age_max} yrs` : null} />
        </div>
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <Box title="Important Dates"><Row k="Start Date" v={job.start_date} /><Row k="Last Date" v={job.last_date} /></Box>
          <Box title="Application Fee"><Row k="General" v={job.fee_general} /><Row k="OBC" v={job.fee_obc} /><Row k="SC/ST" v={job.fee_sc} /></Box>
        </div>
        {job.description && <div className="mt-6 whitespace-pre-wrap text-sm" dangerouslySetInnerHTML={{ __html: job.description }} />}
        <div className="mt-8 flex flex-wrap gap-3">
          {job.apply_link && <a href={job.apply_link} target="_blank" rel="noreferrer" className="px-5 py-2.5 bg-blue-700 text-white rounded-lg font-medium">Apply Online</a>}
          {job.notification_link && <a href={job.notification_link} target="_blank" rel="noreferrer" className="px-5 py-2.5 border rounded-lg font-medium">Notification PDF</a>}
        </div>
        <p className="mt-6 text-xs text-gray-500">⚠️ Ye private website hai. Official notification zaroor check karein.</p>
      </div>
    </div>
  )
}

function Info({ label, value }) { return <div><p className="text-gray-500 text-xs">{label}</p><p className="font-semibold">{value || '—'}</p></div> }
function Box({ title, children }) { return <div className="border rounded-lg p-4"><h2 className="font-semibold mb-2">{title}</h2>{children}</div> }
function Row({ k, v }) { return <div className="flex justify-between text-sm py-1"><span className="text-gray-500">{k}</span><span>{v || '—'}</span></div> }
