'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createSupabaseServerClient } from '@/lib/supabase-server'

function adminAllowed(email) {
  const allowed = (process.env.ADMIN_EMAILS || '').split(',').map((item) => item.trim().toLowerCase()).filter(Boolean)
  return Boolean(email && allowed.includes(email.toLowerCase()))
}

async function requireAdmin() {
  const supabase = await createSupabaseServerClient()
  if (!supabase) throw new Error('Supabase is not configured.')
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user || !adminAllowed(user.email)) throw new Error('Not authorized. Sign in with an approved administrator account.')
  return supabase
}

export async function signInAdmin(formData) {
  const supabase = await createSupabaseServerClient()
  if (!supabase) redirect('/jaishray/login?error=configuration')
  
  const email = String(formData.get('email') || '').trim().toLowerCase()
  const password = String(formData.get('password') || '')
  
  if (!adminAllowed(email)) redirect('/jaishray/login?error=unauthorized')
  
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) redirect('/jaishray/login?error=credentials')
  
  redirect('/jaishray')
}

export async function signOutAdmin() {
  const supabase = await createSupabaseServerClient()
  if (supabase) await supabase.auth.signOut()
  redirect('/jaishray/login')
}

const allowedCategories = ['job','result','admit_card','answer_key','syllabus','admission']

function readJob(formData) {
  const category = String(formData.get('category') || 'job')
  if (!allowedCategories.includes(category)) throw new Error('Invalid category.')
  
  const text = (key) => String(formData.get(key) || '').trim() || null
  const number = (key) => { const value = text(key); return value === null ? null : Number(value) }
  
  return { 
    title: text('title'), 
    slug: text('slug'), 
    category, 
    organization: text('organization'), 
    location: text('location'), 
    qualification: text('qualification'), 
    vacancies: number('vacancies'), 
    start_date: text('start_date'), 
    last_date: text('last_date'), 
    fee_general: text('fee_general'), 
    fee_obc: text('fee_obc'), 
    fee_sc: text('fee_sc'), 
    age_min: number('age_min'), 
    age_max: number('age_max'), 
    apply_link: text('apply_link'), 
    notification_link: text('notification_link'), 
    description: text('description'), 
    selection_process: text('selection_process'), 
    salary: text('salary'), 
    application_process: text('application_process'), 
    state: text('state'), 
    job_type: text('job_type'), 
    status: String(formData.get('status') || 'draft') === 'published' ? 'published' : 'draft', 
    is_featured: formData.get('is_featured') === 'on', 
    published_at: String(formData.get('status')) === 'published' ? new Date().toISOString() : null, 
    updated_at: new Date().toISOString() 
  }
}

export async function saveJob(formData) {
  const supabase = await requireAdmin()
  const id = String(formData.get('id') || '')
  const job = readJob(formData)
  
  if (!job.title || !job.slug) throw new Error('Title and slug are required.')
  
  if (id) { 
    const { error } = await supabase.from('jobs').update(job).eq('id', id)
    if (error) throw new Error(error.message) 
  } else { 
    const { error } = await supabase.from('jobs').insert(job)
    if (error) throw new Error(error.message) 
  }
  
  redirect('/jaishray')
}

export async function deleteJob(formData) {
  const supabase = await requireAdmin()
  const id = String(formData.get('id') || '')
  
  if (!id) throw new Error('Missing job ID.')
  
  const { error } = await supabase.from('jobs').delete().eq('id', id)
  if (error) throw new Error(error.message)
  
  redirect('/jaishray')
}
