import { signInAdmin } from '@/app/jaishray/actions'
export default async function AdminLogin({ searchParams }) {
 const params = await searchParams
 const messages = { configuration: 'Supabase credentials are not configured.', unauthorized: 'This account is not listed as an administrator.', credentials: 'Sign-in failed. Check your email and password.' }
 return <div className="page-wrap max-w-lg"><section className="section-panel"><h1 className="text-2xl font-bold text-blue-950">Administrator Login</h1><p className="text-sm text-gray-500 mt-1 mb-5">Sign in with an approved Supabase Auth account.</p>{messages[params?.error] && <p className="mb-3 rounded bg-red-50 p-3 text-sm text-red-800">{messages[params.error]}</p>}<form action={signInAdmin} className="grid gap-4"><label className="text-sm">Email<input className="admin-input mt-1 block w-full" name="email" type="email" required autoComplete="username"/></label><label className="text-sm">Password<input className="admin-input mt-1 block w-full" name="password" type="password" required autoComplete="current-password"/></label><button className="primary-button">Sign in</button></form></section></div>
}
