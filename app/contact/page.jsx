export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the Job Gyaan team for questions, corrections, or feedback.',
}

const inputClass = 'mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">We’re here to help</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">Contact Us</h1>
        <p className="mt-3 leading-7 text-gray-600">Have a question, found an error, or want to share feedback? Send us a message and we’ll get back to you.</p>

        <form action="mailto:support@jobgyaan.com" method="post" encType="text/plain" className="mt-8 space-y-5">
          <label className="block text-sm font-medium text-gray-700">
            Name
            <input className={inputClass} type="text" name="Name" autoComplete="name" required />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Email
            <input className={inputClass} type="email" name="Email" autoComplete="email" required />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Message
            <textarea className={`${inputClass} min-h-36 resize-y`} name="Message" rows={6} required />
          </label>
          <button type="submit" className="inline-flex w-full items-center justify-center rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto">
            Send message
          </button>
          <p className="text-xs leading-5 text-gray-500">This opens your default email app to send your message.</p>
        </form>

        <div className="mt-8 border-t border-gray-100 pt-6 text-sm text-gray-600">
          <p>Prefer email? Reach us at <a className="font-semibold text-blue-700 transition-colors hover:text-blue-900" href="mailto:support@jobgyaan.com">support@jobgyaan.com</a>.</p>
        </div>
      </section>
    </div>
  )
}
