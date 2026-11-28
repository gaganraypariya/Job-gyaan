import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import { signOutAdmin } from '@/app/admin/actions'
import { CATEGORY_LABELS } from '@/lib/site'

const blank = {}
export default async function AdminPage({ searchParams }) {
 const supabase = await createSupabaseServerClient()
 if (!supabase) redirect('/admin/login?error=configuration')
 const { data: { user } } = await supabase.auth.getUser()
 const allowed = (process.env.ADMIN_EMAILS || '').split(',').map((x) => x.trim().toLowerCase()).includes((user?.email || '').toLowerCase())
 if (!user || !allowed) redirect('/admin/login')
 const params = await searchParams
 const q = String(params?.q || '').trim().replace(/[,%()]/g, ' ')
 let query = supabase.from('jobs').select('id,title,slug,category,status,is_featured,last_date,organization').order('created_at', { ascending: false }).limit(100)
 if (q) query = query.or(`title.ilike.%${q}%,organization.ilike.%${q}%`)
 const { data: jobs, error } = await query
 return <div className="page-wrap"><div className="flex flex-wrap items-center justify-between gap-3 mb-5"><div><h1 className="text-2xl font-bold text-blue-950">Admin Dashboard</h1><p className="text-sm text-gray-500">Signed in as {user.email}</p></div><form action={signOutAdmin}><button className="rounded border bg-white px-4 py-2 text-sm">Sign out</button></form></div>
 <section className="section-panel"><h2 className="text-lg font-bold text-blue-900">{blank.id ? 'Edit listing' : 'Add or edit a listing'}</h2><p className="text-xs text-gray-500 mb-4">Drafts are private; publishing makes the listing visible. Add real information only after checking the official source.</p>
 <form action="/admin/save" method="post" className="grid md:grid-cols-2 gap-3">
  <Field name="title" label="Job title" required/><Field name="slug" label="SEO slug" required/><label className="text-sm">Category<select name="category" className="admin-input block w-full">{Object.entries(CATEGORY_LABELS).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label><Field name="organization" label="Organization"/><Field name="state" label="State"/><Field name="job_type" label="Job type / department"/><Field name="location" label="Location"/><Field name="qualification" label="Qualification"/><Field name="vacancies" label="Total vacancies" type="number"/><Field name="start_date" label="Start date" type="date"/><Field name="last_date" label="Last date" type="date"/><Field name="salary" label="Salary"/><Field name="age_min" label="Minimum age" type="number"/><Field name="age_max" label="Maximum age" type="number"/><Field name="fee_general" label="General fee"/><Field name="fee_obc" label="OBC fee"/><Field name="fee_sc" label="SC/ST fee"/><Field name="apply_link" label="Apply online URL" type="url"/><Field name="notification_link" label="Official notification URL" type="url"/><Field name="selection_process" label="Selection process"/><Field name="application_process" label="Application process"/><label className="md:col-span-2 text-sm">Description<textarea name="description" rows="4" className="admin-input block w-full"/></label><label className="flex gap-2 items-center text-sm"><input type="checkbox" name="is_featured"/> Featured</label><label className="text-sm">Publication status<select name="status" className="admin-input block w-full"><option value="draft">Draft</option><option value="published">Published</option></select></label><button className="primary-button md:col-span-2">Save listing</button>
 </form></section>
 <section className="section-panel"><div className="section-heading"><h2>Manage Listings</h2><form className="flex gap-2"><input className="admin-input" name="q" defaultValue={q} placeholder="Search title or organization"/><button className="primary-button">Filter</button></form></div>
 {error && <p className="empty-state">{error.message} Check the migration and Supabase row-level policies.</p>}
 <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b text-gray-500"><th className="p-2">Listing</th><th className="p-2">Category</th><th className="p-2">Status</th><th className="p-2">Last date</th><th className="p-2">Action</th></tr></thead><tbody>{jobs?.map((job)=><tr className="border-b" key={job.id}><td className="p-2"><b>{job.title}</b><div className="text-xs text-gray-500">{job.organization}</div></td><td className="p-2">{CATEGORY_LABELS[job.category] || job.category}</td><td className="p-2">{job.status}{job.is_featured ? ' · featured' : ''}</td><td className="p-2">{job.last_date || '—'}</td><td className="p-2"><Link className="text-blue-700" href={`/job/${job.slug}`}>View</Link></td></tr>)}</tbody></table></div>
 {!jobs?.length && !error && <p className="empty-state mt-3">No listings found.</p>}</section>
 </div>
}
function Field({ name, label, type='text', required=false }) { return <label className="text-sm">{label}<input className="admin-input block w-full mt-1" name={name} type={type} required={required}/></label> }
