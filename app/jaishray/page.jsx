'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

const empty = { 
  title:'', slug:'', category:'job', organization:'', location:'',
  qualification:'', vacancies:'', start_date:'', last_date:'',
  fee_general:'', fee_obc:'', fee_sc:'', age_min:'', age_max:'',
  apply_link:'', notification_link:'', description:'', is_featured:false 
}

export default function Admin() {
  const router = useRouter()
  const [form, setForm] = useState(empty)
  const [msg, setMsg] = useState('')
  const [isLoading, setIsLoading] = useState(true) // Security check ke liye
  
  // 🔒 SECURITY CHECK: Jab page load ho, check karo login hai ya nahi
  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        // Agar login nahi hai, toh login page par bhej do
        router.push('/jaishray/login')
      } else {
        // Login hai, toh form dikhao
        setIsLoading(false)
      }
    }
    checkUser()
  }, [router])

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const makeSlug = () => update('slug', form.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))
  
  const submit = async (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      vacancies: form.vacancies ? Number(form.vacancies) : null,
      age_min: form.age_min ? Number(form.age_min) : null,
      age_max: form.age_max ? Number(form.age_max) : null,
      start_date: form.start_date || null,
      last_date: form.last_date || null,
    }
    const { error } = await supabase.from('jobs').insert(payload)
    if (error) setMsg('❌ ' + error.message)
    else { setMsg('✅ Post added successfully!'); setForm(empty) }
  }

  const isJob = form.category === 'job'
  const isResultOrAdmit = form.category === 'result' || form.category === 'admit_card' || form.category === 'answer_key'

  // 🔒 Agar check ho raha hai, toh loading screen dikhao
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Checking access...</div>
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Add New Post</h1>
        <button 
          onClick={async () => { await supabase.auth.signOut(); router.push('/jaishray/login') }}
          className="text-sm text-red-600 hover:underline"
        >
          Logout
        </button>
      </div>

      <form onSubmit={submit} className="bg-white border rounded-xl p-6 space-y-4 shadow-sm">
        {msg && <p className="text-sm font-medium p-3 bg-gray-100 rounded">{msg}</p>}

        <Field label="Title" value={form.title} onChange={v => update('title', v)} required />
        <div className="flex gap-2 items-end">
          <Field label="Slug (URL)" value={form.slug} onChange={v => update('slug', v)} required />
          <button type="button" onClick={makeSlug} className="px-3 py-2 bg-gray-200 rounded text-sm hover:bg-gray-300">Auto</button>
        </div>
        <Select label="Category" value={form.category} onChange={v => update('category', v)} options={['job','result','admit_card','answer_key','syllabus']} />
        <Field label="Organization" value={form.organization} onChange={v => update('organization', v)} />

        {isJob && (
          <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg space-y-4">
            <h3 className="text-sm font-semibold text-blue-800">Job Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Location" value={form.location} onChange={v => update('location', v)} />
              <Field label="Qualification" value={form.qualification} onChange={v => update('qualification', v)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Vacancies" type="number" value={form.vacancies} onChange={v => update('vacancies', v)} />
              <Field label="Apply Link" value={form.apply_link} onChange={v => update('apply_link', v)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Start Date" type="date" value={form.start_date} onChange={v => update('start_date', v)} />
              <Field label="Last Date" type="date" value={form.last_date} onChange={v => update('last_date', v)} />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <Field label="Fee Gen" value={form.fee_general} onChange={v => update('fee_general', v)} />
              <Field label="Fee OBC" value={form.fee_obc} onChange={v => update('fee_obc', v)} />
              <Field label="Fee SC/ST" value={form.fee_sc} onChange={v => update('fee_sc', v)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Age Min" type="number" value={form.age_min} onChange={v => update('age_min', v)} />
              <Field label="Age Max" type="number" value={form.age_max} onChange={v => update('age_max', v)} />
            </div>
          </div>
        )}

        {isResultOrAdmit && (
          <div className="p-4 bg-green-50 border border-green-100 rounded-lg space-y-4">
            <h3 className="text-sm font-semibold text-green-800">Links</h3>
            <Field label="Download / Check Link" value={form.apply_link} onChange={v => update('apply_link', v)} />
            <Field label="Official Notification Link" value={form.notification_link} onChange={v => update('notification_link', v)} />
          </div>
        )}

        <div>
          <label className="text-sm font-medium">Details / Article (HTML allowed)</label>
          <p className="text-xs text-gray-500 mb-1">Yahan syllabus, instructions, ya puri details likho.</p>
          <textarea value={form.description} onChange={e => update('description', e.target.value)} rows={8} className="w-full border rounded px-3 py-2 mt-1 text-sm font-mono" placeholder="<p>Yahan details likhein...</p>"/>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.is_featured} onChange={e => update('is_featured', e.target.checked)} />
          Featured (Home page par upar dikhega)
        </label>

        <button className="w-full bg-blue-700 text-white py-2.5 rounded-lg font-medium hover:bg-blue-800">Publish Post</button>
      </form>
    </div>
  )
}

function Field({ label, value, onChange, type = 'text', required }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input type={type} value={value} required={required} onChange={e => onChange(e.target.value)} className="w-full border rounded px-3 py-2 mt-1 text-sm" />
    </div>
  )
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} className="w-full border rounded px-3 py-2 mt-1 text-sm">
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
}
