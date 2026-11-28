import { createSupabaseServerClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { saveJob, signOutAdmin } from './actions'

export default async function AdminPage() {
  const supabase = await createSupabaseServerClient()
  
  // 🔒 1. Server-side Security Check
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/jaishray/login')

  const allowed = (process.env.ADMIN_EMAILS || '').split(',').map(e => e.trim().toLowerCase())
  if (!allowed.includes(user.email.toLowerCase())) redirect('/jaishray/login?error=unauthorized')

  // 📝 2. Main Form (Server Action ke saath)
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Add New Post</h1>
        
        {/* Logout Button (Server Action) */}
        <form action={signOutAdmin}>
          <button className="text-sm text-red-600 hover:underline">Logout</button>
        </form>
      </div>

      {/* Form action={saveJob} ka use karta hai */}
      <form action={saveJob} className="bg-white border rounded-xl p-6 space-y-4 shadow-sm">
        
        <Field label="Title" name="title" required />
        <div className="flex gap-2 items-end">
          <Field label="Slug (URL)" name="slug" required />
          <span className="text-xs text-gray-500 pb-3">(Title se copy karein)</span>
        </div>
        
        <Select label="Category" name="category" options={['job','result','admit_card','answer_key','syllabus']} />
        <Field label="Organization" name="organization" />

        {/* Job Details */}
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

        {/* Result / Admit Card Details */}
        <div className="p-4 bg-green-50 border border-green-100 rounded-lg space-y-4">
          <h3 className="text-sm font-semibold text-green-800">Links (Result / Admit Card ke liye)</h3>
          <Field label="Download / Check Link" name="apply_link" />
          <Field label="Official Notification Link" name="notification_link" />
        </div>

        {/* Description */}
        <div>
          <label className="text-sm font-medium">Details / Article (HTML allowed)</label>
          <p className="text-xs text-gray-500 mb-1">Yahan syllabus, instructions, ya puri details likho.</p>
          <textarea name="description" rows={8} className="w-full border rounded px-3 py-2 mt-1 text-sm font-mono" placeholder="<p>Yahan details likhein...</p>"/>
        </div>

        {/* Publish Status & Featured */}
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
    </div>
  )
}

// Input Component
function Field({ label, name, type = 'text', required }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input type={type} name={name} required={required} className="w-full border rounded px-3 py-2 mt-1 text-sm outline-none focus:border-blue-500" />
    </div>
  )
}

// Select Component
function Select({ label, name, options }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <select name={name} className="w-full border rounded px-3 py-2 mt-1 text-sm outline-none focus:border-blue-500">
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
        }
