import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'

export const revalidate = 0

export default async function QualificationPage({ params }) {
  const resolvedParams = await params
  const type = decodeURIComponent(resolvedParams.type) // e.g., 10th, 12th, graduate

  // Supabase me 'ilike' use karenge taaki "10th, 12th" wali jobs bhi dikhein
  const { data: jobs } = await supabase
    .from('jobs')
    .select('*')
    .eq('category', 'job')
    .ilike('qualification', `%${type}%`)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6 border-b pb-4">
        <h1 className="text-2xl font-bold capitalize text-blue-900">
          {type} Pass Government Jobs
        </h1>
        <p className="text-sm text-gray-500 mt-1">Find all latest sarkari naukri for {type} pass candidates.</p>
      </div>

      <div className="bg-white rounded-xl border divide-y shadow-sm">
        {jobs?.map(j => (
          <Link key={j.id} href={`/job/${j.slug}`} className="block p-4 hover:bg-gray-50 transition">
            <div className="flex justify-between items-start gap-4">
              <div>
                <p className="text-xs text-blue-600 font-medium">{j.organization}</p>
                <h3 className="font-semibold text-gray-800">{j.title}</h3>
                <div className="flex flex-wrap gap-3 text-xs text-gray-500 mt-1">
                  <span>📍 {j.location || '—'}</span>
                  <span>🎓 {j.qualification || '—'}</span>
                  <span>👥 {j.vacancies || '—'} posts</span>
                </div>
              </div>
              <div className="text-right text-xs text-gray-500 shrink-0">
                <p>Last Date</p>
                <p className="font-semibold text-red-600">{j.last_date || '—'}</p>
              </div>
            </div>
          </Link>
        ))}
        {!jobs?.length && (
          <p className="p-8 text-center text-gray-500">
            No jobs found for {type} qualification.
          </p>
        )}
      </div>
    </div>
  )
          }
