import { createSupabaseServerClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { deleteJob, saveJob, signOutAdmin } from './actions'

export default async function AdminPage() {
  const supabase = await createSupabaseServerClient()
  if (!supabase) redirect('/jaishray/login?error=configuration')

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/jaishray/login')

  const allowed = (process.env.ADMIN_EMAILS || '').split(',').map(e => e.trim().toLowerCase()).filter(Boolean)
  if (!allowed.includes(user.email?.toLowerCase())) redirect('/jaishray/login?error=unauthorized')

  const { data: jobs, error } = await supabase
    .from('jobs')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Add New Post</h1>
        <form action={signOutAdmin}>
          <button className="text-sm text-red-600 hover:underline">Logout</button>
        </form>
      </div>

      <form action={saveJob} className="bg-white border rounded-xl p-6 space-y-4 shadow-sm">
        <Field label="Title" name="title" required />
        <div className="flex gap-2 items-end">
          <Field label="Slug (URL)" name="slug" required />
          <span className="text-xs text-gray-500 pb-3">(Title se copy karein)</span>
        </div>
        <Select label="Category" name="category" options={['job','result','admit_card','answer_key','syllabus','admission']} />
        <Field label="Organization" name="organization" />

        <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg space-y-4">
          <h3 className="text-sm font-semibold text-blue-800">Job Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Location" name="location" />
            <Field label="Qualification" name="qualification" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Vacancies" name="vacancies" type="number" />
            <Field label="Apply Link" name="apply_link" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Start Date" name="start_date" type="date" />
            <Field label="Last Date" name="last_date" type="date" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Field label="Fee Gen" name="fee_general" />
            <Field label="Fee OBC" name="fee_obc" />
            <Field label="Fee SC/ST" name="fee_sc" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Age Min" name="age_min" type="number" />
            <Field label="Age Max" name="age_max" type="number" />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium">Details / Article (HTML allowed)</label>
          <textarea name="description" rows={8} className="w-full border rounded px-3 py-2 mt-1 text-sm font-mono" placeholder="<p>Yahan details likhein...</p>" />
        </div>

        <div className="grid grid-cols-2 gap-4 items-center pt-2">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="is_featured" />
            Featured (Home page par upar dikhega)
          </label>
          <div className="flex items-center gap-2 justify-end">
            <span className="text-sm font-medium">Status:</span>
            <select name="status" className="border rounded px-2 py-1 text-sm">
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
        </div>

        <button type="submit" className="w-full bg-blue-700 text-white py-2.5 rounded-lg font-medium hover:bg-blue-800">Save Post</button>
      </form>

      <section className="mt-8">
        <h2 className="text-lg font-bold mb-3">Posts</h2>
        {error && <p className="text-sm text-red-600 mb-3">Failed to load jobs: {error.message}</p>}
        <div className="overflow-x-auto border rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs?.length ? jobs.map((job) => (
                <tr key={job.id} className="border-t">
                  <td className="px-4 py-3 font-medium">{job.title}</td>
                  <td className="px-4 py-3">{job.category}</td>
                  <td className="px-4 py-3">
                    {job.created_at ? new Date(job.created_at).toLocaleDateString() : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Link href={`/jaishray/edit/${job.id}`} className="text-blue-700 hover:underline">Edit</Link>
                      <form action={deleteJob}>
                        <input type="hidden" name="id" value={job.id} />
                        <button type="submit" className="text-red-600 hover:underline">Delete</button>
                      </form>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-gray-500">No posts found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

function Field({ label, name, type = 'text', required, defaultValue = '' }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input type={type} name={name} required={required} defaultValue={defaultValue} className="w-full border rounded px-3 py-2 mt-1 text-sm outline-none focus:border-blue-500" />
    </div>
  )
}

function Select({ label, name, options, defaultValue }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <select name={name} defaultValue={defaultValue} className="w-full border rounded px-3 py-2 mt-1 text-sm outline-none focus:border-blue-500">
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
}
