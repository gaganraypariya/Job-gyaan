export async function GET() {
 const { createSupabaseServerClient } = await import('@/lib/supabase-server')
 const supabase = await createSupabaseServerClient()
 if (!supabase) return new Response('Supabase is not configured', { status: 503 })
 const { data: { user } } = await supabase.auth.getUser()
 const allowed = (process.env.ADMIN_EMAILS || '').split(',').map((x)=>x.trim().toLowerCase()).includes((user?.email || '').toLowerCase())
 if (!user || !allowed) return new Response('Unauthorized', { status: 401 })
 return Response.redirect(new URL('/jaishray', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'))
}
