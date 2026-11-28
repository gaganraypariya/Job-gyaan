import { signInAdmin } from '@/app/jaishray/actions'

export default async function AdminLogin({ searchParams }) {
  const params = await searchParams
  
  const messages = { 
    configuration: 'Supabase credentials are not configured.', 
    unauthorized: 'This account is not listed as an administrator.', 
    credentials: 'Sign-in failed. Check your email and password.' 
  }

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <section className="bg-white border rounded-xl p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-blue-950 text-center">Administrator Login</h1>
        <p className="text-sm text-gray-500 mt-1 mb-6 text-center">
          Sign in with an approved Supabase Auth account.
        </p>

        {messages[params?.error] && (
          <p className="mb-4 rounded bg-red-50 p-3 text-sm text-red-800 border border-red-100">
            {messages[params.error]}
          </p>
        )}

        <form action={signInAdmin} className="grid gap-4">
          <label className="text-sm font-medium">
            Email
            <input 
              className="w-full border rounded px-3 py-2 mt-1 text-sm outline-none focus:border-blue-500" 
              name="email" 
              type="email" 
              required 
              autoComplete="username"
            />
          </label>
          <label className="text-sm font-medium">
            Password
            <input 
              className="w-full border rounded px-3 py-2 mt-1 text-sm outline-none focus:border-blue-500" 
              name="password" 
              type="password" 
              required 
              autoComplete="current-password"
            />
          </label>
          <button className="mt-2 w-full bg-blue-700 text-white py-2.5 rounded-lg font-medium hover:bg-blue-800 transition">
            Sign in
          </button>
        </form>
      </section>
    </div>
  )
}
