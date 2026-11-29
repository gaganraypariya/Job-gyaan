import Link from 'next/link'
import { redirect } from 'next/navigation'
import { BriefcaseBusiness, Link2, ListChecks, LogOut, Newspaper } from 'lucide-react'
import DeleteButton from '@/components/delete-button'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import { saveJob, signOutAdmin } from './actions'

const categories = ['job', 'result', 'admit_card', 'answer_key', 'syllabus', 'admission']
const qualifications = ['10th', '12th', 'Graduate', 'Post Graduate', 'B.Tech', 'Diploma', 'ITI']
const inputClass = 'mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 shadow-sm outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
const sectionClass = 'space-y-5 rounded-xl border border-gray-200 bg-gray-50 p-5 sm:p-6'

export default async function AdminPage() {
  const supabase = await createSupabaseServerClient()
  if (!supabase) redirect('/jaishray/login?error=configuration')

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/jaishray/login')

  const allowed = (process.env.ADMIN_EMAILS || '').split(',').map((email) => email.trim().toLowerCase()).filter(Boolean)
  if (!allowed.includes(user.email?.toLowerCase())) redirect('/jaishray/login?error=unauthorized')

  const { data: jobs, error } = await supabase
    .from('jobs')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">Job Gyaan dashboard</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Create a post</h1>
          <p className="mt-1 text-sm text-gray-500">Add and manage published job and exam updates.</p>
        </div>
        <form action={signOutAdmin}>
          <button className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50">
            <LogOut size={16} aria-hidden="true" /> Sign out
          </button>
        </form>
      </header>

      <form action={saveJob} className="space-y-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-xl sm:p-8">
        <section className={sectionClass}>
          <SectionHeading icon={Newspaper} title="Basic Information" description="Set the post title, URL, category, and organization." />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Post title" name="title" required placeholder="e.g. State Recruitment 2026" />
            <Field label="Slug (URL)" name="slug" required placeholder="e.g. state-recruitment-2026" />
            <Field label="Category" name="category" list="categories" required placeholder="Select or type new..." />
            <Field label="Organization" name="organization" placeholder="Department or organization name" />
            <datalist id="categories">{categories.map((category) => <option key={category} value={category} />)}</datalist>
          </div>
        </section>

        <section className={sectionClass}>
          <SectionHeading icon={BriefcaseBusiness} title="Job Details" description="Provide eligibility, location, dates, fees, and employment information." />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Location" name="location" placeholder="City, state, or nationwide" />
            <Field label="State" name="state" placeholder="State or region" />
            <Field label="Qualification" name="qualification" list="qualifications" placeholder="Select or type new..." />
            <datalist id="qualifications">{qualifications.map((qualification) => <option key={qualification} value={qualification} />)}</datalist>
            <Field label="Job type" name="job_type" placeholder="Full-time, contract, etc." />
            <Field label="Salary" name="salary" placeholder="Salary or pay scale" />
            <Field label="Vacancies" name="vacancies" type="number" placeholder="Number of openings" />
            <Field label="Application start date" name="start_date" type="date" />
            <Field label="Last date to apply" name="last_date" type="date" />
            <Field label="Minimum age" name="age_min" type="number" />
            <Field label="Maximum age" name="age_max" type="number" />
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Fee — General" name="fee_general" placeholder="e.g. ₹500" />
            <Field label="Fee — OBC" name="fee_obc" placeholder="e.g. ₹250" />
            <Field label="Fee — SC / ST" name="fee_sc" placeholder="e.g. Exempted" />
          </div>
        </section>

        <section className={sectionClass}>
          <SectionHeading icon={Link2} title="Description & Links" description="Add official URLs and the post content applicants need." />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Apply online URL" name="apply_link" type="url" placeholder="https://..." />
            <Field label="Official notification URL" name="notification_link" type="url" placeholder="https://..." />
          </div>
          <TextArea label="Description / article (HTML allowed)" name="description" rows={8} placeholder="Write the full job or exam update..." />
          <TextArea label="Selection process" name="selection_process" rows={4} placeholder="Describe the selection stages" />
          <TextArea label="Application process" name="application_process" rows={4} placeholder="Explain how to apply" />
        </section>

        <section className={sectionClass}>
          <SectionHeading icon={ListChecks} title="Publishing Options" description="Choose the visibility and feature status of this post." />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
              <input type="checkbox" name="is_featured" className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
              Feature this post on the home page
            </label>
            <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
              Status
              <select name="status" defaultValue="draft" className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </label>
          </div>
        </section>

        <button type="submit" className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-blue-800 py-3 text-base font-bold text-white shadow-md transition-all hover:from-blue-700 hover:to-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          Save Post
        </button>
      </form>

      <section className="mt-10">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900">Existing posts</h2>
          <p className="mt-1 text-sm text-gray-500">Review, edit, or remove posts from your portal.</p>
        </div>
        {error && <p className="mb-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">Failed to load jobs: {error.message}</p>}
        <div className="mt-10 overflow-x-auto rounded-xl border border-gray-200 bg-white shadow">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">Title</th>
                <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">Category</th>
                <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">Status</th>
                <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">Date</th>
                <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {jobs?.length ? jobs.map((job) => (
                <tr key={job.id} className="transition-colors hover:bg-gray-50">
                  <td className="min-w-56 px-4 py-3">
                    <div className="font-medium text-gray-900">{job.title}</div>
                    {job.organization && <div className="mt-0.5 text-xs text-gray-500">{job.organization}</div>}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">{job.category}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${job.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {job.status === 'published' ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                    {job.created_at ? new Date(job.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Link href={`/job/${job.slug}`} target="_blank" rel="noopener noreferrer" className="rounded px-3 py-1 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 hover:text-blue-900">View</Link>
                      <Link href={`/jaishray/edit/${job.id}`} className="rounded px-3 py-1 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 hover:text-blue-900">Edit</Link>
                      <DeleteButton id={job.id} />
                    </div>
                  </td>
                </tr>
              )) : <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-500">No posts found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700"><Icon size={20} aria-hidden="true" /></span>
      <div><h2 className="font-semibold text-gray-900">{title}</h2><p className="mt-1 text-sm leading-5 text-gray-500">{description}</p></div>
    </div>
  )
}

function Field({ label, name, type = 'text', required = false, placeholder = '', list }) {
  return (
    <label className="block text-sm font-medium text-gray-700">
      {label}{required && <span className="ml-1 text-red-500" aria-hidden="true">*</span>}
      <input type={type} name={name} required={required} placeholder={placeholder} list={list} className={inputClass} />
    </label>
  )
}

function TextArea({ label, name, rows, placeholder }) {
  return (
    <label className="block text-sm font-medium text-gray-700">
      {label}
      <textarea name={name} rows={rows} placeholder={placeholder} className={`${inputClass} resize-y`} />
    </label>
  )
}
