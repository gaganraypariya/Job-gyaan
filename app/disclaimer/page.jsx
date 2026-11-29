export const metadata = {
  title: 'Disclaimer',
  description: 'Important information about the independent nature and content of Job Gyaan.',
}

export default function DisclaimerPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-blue-900">Disclaimer</h1>
      <div className="mt-6 space-y-4 text-gray-700 leading-7">
        <p><strong>This is a private website and not associated with any government body. Verify details from official notifications.</strong></p>
        <p>Job Gyaan is an independent information portal. We share summaries and links relating to jobs, results, admit cards, answer keys, syllabi and admissions for general informational purposes only.</p>
        <p>Although we make reasonable efforts to keep information current, we do not guarantee that any content is complete, accurate or up to date. Dates, eligibility criteria, fees, vacancies and other details may change. Always consult the relevant official notification or authority before applying, making a payment or taking any other action.</p>
        <p>Links to third-party and official websites are provided for convenience. We are not responsible for the content, availability or practices of external websites.</p>
      </div>
    </article>
  )
}
