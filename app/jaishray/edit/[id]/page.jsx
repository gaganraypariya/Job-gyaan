import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import AdminSelectField from '@/components/admin-select-field'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import { saveJob } from '@/app/jaishray/actions'

const inputClass = 'mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
const sectionClass = 'space-y-4 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5'
const gridClass = 'grid grid-cols-1 gap-4 md:grid-cols-2'
const qualificationOptions = ['10th', '12th', 'Graduate', 'Post Graduate', 'Diploma', 'ITI', 'B.Tech']
const tagOptions = ['Railway', 'Banking', 'Police', 'Teaching', 'Defence', 'Central Government']

function asArray(value) {
  if (Array.isArray(value)) return value.map((item) => String(item))
  return value ? [String(value)] : []
}

function Field({ label, name, type = 'text', value, placeholder = '' }) {
  return (
    <label className="block text-sm font-medium text-gray-700">
      {label}
      <input className={inputClass} name={name} type={type} defaultValue={value ?? ''} placeholder={placeholder} />
    </label>
  )
}

function TextArea({ label, name, value, rows = 4, placeholder = '' }) {
  return (
    <label className="block text-sm font-medium text-gray-700">
      {label}
      <textarea className={`${inputClass} resize-y`} name={name} rows={rows} defaultValue={value ?? ''} placeholder={placeholder} />
    </label>
  )
}

export default async function EditJobPage({ params }) {
  const { id } = await params
  const supabase = await createSupabaseServerClient()
  if (!supabase) redirect('/jaishray/login')

  const { data: { user }, error: authError } = await supabase.auth.getUser()
  const allowedEmails = (process.env.ADMIN_EMAILS || '').split(',').map((email) => email.trim().toLowerCase()).filter(Boolean)
  if (authError || !user || !allowedEmails.includes(user.email?.toLowerCase())) redirect('/jaishray/login')

  const { data: job, error } = await supabase.from('jobs').select('*').eq('id', id).maybeSingle()
  if (error || !job) notFound()

  const qualifications = asArray(job.qualification)
  const tags = asArray(job.tags)

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:py-8">
      <Link href="/jaishray" className="mb-5 inline-flex text-sm font-semibold text-blue-700 transition-colors hover:text-blue-900">← Back to Dashboard</Link>
      <header className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">Fast Job Alert dashboard</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900">Edit post</h1>
        <p className="mt-1 text-sm text-gray-500">Update the post details and publishing options.</p>
      </header>

      <form action={saveJob} className="space-y-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl sm:p-5">
        <input type="hidden" name="id" value={job.id} />

        <section className={sectionClass}>
          <h2 className="text-sm font-semibold text-gray-900">Basic Information</h2>
          <div className={gridClass}>
            <Field label="Post title" name="title" value={job.title} placeholder="e.g. State Recruitment 2026" />
            <Field label="Slug (URL)" name="slug" value={job.slug} placeholder="e.g. state-recruitment-2026" />
            <AdminSelectField label="Category" name="category" options={['job', 'result', 'admit_card', 'answer_key', 'syllabus', 'admission']} defaultValue={job.category || 'job'} required />
            <Field label="Organization" name="organization" value={job.organization} placeholder="Department or organization name" />
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="text-sm font-semibold text-gray-900">Job Details</h2>
          <div className={gridClass}>
            <Field label="Location" name="location" value={job.location} placeholder="City, state, or nationwide" />
            <Field label="State" name="state" value={job.state} placeholder="State or region" />
            <Field label="Job type" name="job_type" value={job.job_type} placeholder="Full-time, contract, etc." />
            <Field label="Salary" name="salary" value={job.salary} placeholder="Salary or pay scale" />
            <Field label="Vacancies" name="vacancies" type="number" value={job.vacancies} placeholder="Number of openings" />
          </div>

          <fieldset className="rounded-lg border border-gray-200 bg-white p-3 sm:p-4">
            <legend className="px-1 text-sm font-semibold text-gray-800">Qualifications</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
              {qualificationOptions.map((qualification) => <label key={qualification} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-50"><input type="checkbox" name="qualification" value={qualification} defaultChecked={qualifications.includes(qualification)} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />{qualification}</label>)}
            </div>
            <label className="mt-3 block text-sm font-medium text-gray-700">Other qualification<input type="text" name="qualification" defaultValue={qualifications.filter((item) => !qualificationOptions.includes(item)).join(', ')} placeholder="Enter another qualification" className={inputClass} /></label>
          </fieldset>

          <fieldset className="rounded-lg border border-gray-200 bg-white p-3 sm:p-4">
            <legend className="px-1 text-sm font-semibold text-gray-800">Job Tags</legend>
            <p className="mb-2 text-xs text-gray-500">Select all categories that describe this job.</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {tagOptions.map((tag) => <label key={tag} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-50"><input type="checkbox" name="tags" value={tag} defaultChecked={tags.includes(tag)} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />{tag}</label>)}
            </div>
            <label className="mt-3 block text-sm font-medium text-gray-700">Other tags (comma-separated)<input type="text" name="tags" defaultValue={tags.filter((tag) => !tagOptions.includes(tag)).join(', ')} placeholder="Add other tags" className={inputClass} /></label>
          </fieldset>

          <div className={gridClass}>
            <Field label="Application start date" name="start_date" type="date" value={job.start_date} />
            <Field label="Last date to apply" name="last_date" type="date" value={job.last_date} />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Field label="Fee — General" name="fee_general" value={job.fee_general} placeholder="e.g. ₹500" />
            <Field label="Fee — OBC" name="fee_obc" value={job.fee_obc} placeholder="e.g. ₹250" />
            <Field label="Fee — SC / ST" name="fee_sc" value={job.fee_sc} placeholder="e.g. Exempted" />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field label="Minimum age" name="age_min" type="number" value={job.age_min} />
            <Field label="Maximum age" name="age_max" type="number" value={job.age_max} />
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="text-sm font-semibold text-gray-900">Description &amp; Links</h2>
          <div className={gridClass}>
            <Field label="Apply online URL" name="apply_link" type="url" value={job.apply_link} placeholder="https://..." />
            <Field label="Official notification URL" name="notification_link" type="url" value={job.notification_link} placeholder="https://..." />
          </div>
          <TextArea label="Description / article (HTML allowed)" name="description" value={job.description} rows={5} placeholder="Write the full job or exam update..." />
          <div className={gridClass}>
            <TextArea label="Selection process" name="selection_process" value={job.selection_process} rows={3} placeholder="Describe the selection stages" />
            <TextArea label="Application process" name="application_process" value={job.application_process} rows={3} placeholder="Explain how to apply" />
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="text-sm font-semibold text-gray-900">Publishing Options</h2>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700"><input type="checkbox" name="is_featured" defaultChecked={job.is_featured} className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />Feature this post on the home page</label>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">Status<select name="status" defaultValue={job.status || 'draft'} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"><option value="draft">Draft</option><option value="published">Published</option></select></label>
          </div>
        </section>

        <button type="submit" className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-blue-800 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:from-blue-700 hover:to-blue-900">Update Post</button>
      </form>
    </main>
  )
}
