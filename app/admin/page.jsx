'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

const empty = {
  title: '', slug: '', category: 'job', organization: '', location: '', qualification: '', vacancies: '',
  start_date: '', last_date: '', fee_general: '', fee_obc: '', fee_sc: '', age_min: '', age_max: '',
  apply_link: '', notification_link: '', description: '', is_featured: false,
}

export default function Admin() {
  const [form, setForm] = useState(empty)
  const [msg, setMsg] = useState('')
  const [saving, setSaving] = useState(false)
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const makeSlug = () => update('slug', form.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))

  const submit = async (event) => {
    event.preventDefault()
    if (!supabase) {
      setMsg('❌ Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.')
      return
    }
    setSaving(true)
    setMsg('')
    const payload = {
      ...form,
      vacancies: form.vacancies ? Number(form.vacancies) : null,
      age_min: form.age_min ? Number(form.age_min) : null,
      age_max: form.age_max ? Number(form.age_max) : null,
      start_date: form.start_date || null,
      last_date: form.last_date || null,
    }
    const { error } = await supabase.from('jobs').insert(payload)
    if (error) setMsg(`❌ ${error.message}`)
    else {
      setMsg('✅ Job added!')
      setForm(empty)
    }
    setSaving(false)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-xl font-bold mb-4">Add Job</h1>
      <form onSubmit={submit} className="bg-white border rounded-xl p-6 space-y-4">
        {msg && <p role="status" className="text-sm">{msg}</p>}
        <Field label="Title" value={form.title} onChange={(value) => update('title', value)} required />
        <div className="flex gap-2 items-end"><Field label="Slug" value={form.slug} onChange={(value) => update('slug', value)} required /><button type="button" onClick={makeSlug} className="px-3 py-2 bg-gray-200 rounded text-sm">Auto</button></div>
        <Select label="Category" value={form.category} onChange={(value) => update('category', value)} options={['job', 'result', 'admit_card', 'answer_key', 'syllabus']} />
        <Field label="Organization" value={form.organization} onChange={(value) => update('organization', value)} />
        <Field label="Location" value={form.location} onChange={(value) => update('location', value)} />
        <Field label="Qualification" value={form.qualification} onChange={(value) => update('qualification', value)} />
        <Field label="Vacancies" type="number" value={form.vacancies} onChange={(value) => update('vacancies', value)} />
        <div className="grid grid-cols-2 gap-4"><Field label="Start Date" type="date" value={form.start_date} onChange={(value) => update('start_date', value)} /><Field label="Last Date" type="date" value={form.last_date} onChange={(value) => update('last_date', value)} /></div>
        <div className="grid grid-cols-3 gap-4"><Field label="Fee General" value={form.fee_general} onChange={(value) => update('fee_general', value)} /><Field label="Fee OBC" value={form.fee_obc} onChange={(value) => update('fee_obc', value)} /><Field label="Fee SC/ST" value={form.fee_sc} onChange={(value) => update('fee_sc', value)} /></div>
        <div className="grid grid-cols-2 gap-4"><Field label="Age Min" type="number" value={form.age_min} onChange={(value) => update('age_min', value)} /><Field label="Age Max" type="number" value={form.age_max} onChange={(value) => update('age_max', value)} /></div>
        <Field label="Apply Link" type="url" value={form.apply_link} onChange={(value) => update('apply_link', value)} />
        <Field label="Notification Link" type="url" value={form.notification_link} onChange={(value) => update('notification_link', value)} />
        <div><label htmlFor="description" className="text-sm font-medium">Description</label><textarea id="description" value={form.description} onChange={(event) => update('description', event.target.value)} rows={5} className="w-full border rounded px-3 py-2 mt-1 text-sm" /></div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_featured} onChange={(event) => update('is_featured', event.target.checked)} />Featured</label>
        <button disabled={saving} className="w-full bg-blue-700 disabled:opacity-60 text-white py-2.5 rounded-lg font-medium">{saving ? 'Saving…' : 'Save Job'}</button>
      </form>
    </div>
  )
}

function Field({ label, value, onChange, type = 'text', required = false }) {
  const id = `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return <div><label htmlFor={id} className="text-sm font-medium">{label}</label><input id={id} type={type} value={value} required={required} onChange={(event) => onChange(event.target.value)} className="w-full border rounded px-3 py-2 mt-1 text-sm" /></div>
}
function Select({ label, value, onChange, options }) {
  const id = `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return <div><label htmlFor={id} className="text-sm font-medium">{label}</label><select id={id} value={value} onChange={(event) => onChange(event.target.value)} className="w-full border rounded px-3 py-2 mt-1 text-sm">{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></div>
}
