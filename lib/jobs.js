import { createSupabaseServerClient } from '@/lib/supabase-server'

export async function getPublishedJobs({ category, search, state, page = 1, pageSize = 12, featured, includeExpired = true } = {}) {
  const supabase = await createSupabaseServerClient()
  if (!supabase) return { jobs: [], count: 0, error: 'Supabase is not configured.' }
  let query = supabase.from('jobs').select('*', { count: 'exact' }).eq('status', 'published')
  if (category) query = query.eq('category', category)
  if (state) query = query.ilike('state', state)
  if (featured) query = query.eq('is_featured', true)
  if (search) {
    // Keep user input out of PostgREST filter syntax. Array fields must use
    // the `cs` (contains) operator rather than text `ilike` operators.
    const term = search.replace(/[,%(){}"\\]/g, ' ').trim().slice(0, 100)
    if (term) {
      const escapedTerm = term.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
      query = query.or(`title.ilike.%${term}%,organization.ilike.%${term}%,state.ilike.%${term}%,category.ilike.%${term}%,qualification.cs.{"${escapedTerm}"},tags.cs.{"${escapedTerm}"}`)
    }
  }
  if (!includeExpired) query = query.or(`last_date.is.null,last_date.gte.${new Date().toISOString().slice(0, 10)}`)
  const from = (Math.max(1, Number(page) || 1) - 1) * pageSize
  const { data, count, error } = await query.order('is_featured', { ascending: false }).order('created_at', { ascending: false }).range(from, from + pageSize - 1)
  return { jobs: data || [], count: count || 0, error: error?.message || null }
}

export async function getJobBySlug(slug) {
  const supabase = await createSupabaseServerClient()
  if (!supabase) return { job: null, error: 'Supabase is not configured.' }
  const { data, error } = await supabase.from('jobs').select('*').eq('slug', slug).eq('status', 'published').maybeSingle()
  return { job: data, error: error?.message || null }
}
