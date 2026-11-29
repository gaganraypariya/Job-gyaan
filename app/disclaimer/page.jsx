export const metadata = {
  title: 'Disclaimer',
  description: 'Important information about the independent nature and content of Job Gyaan.',
}

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <h1 className="text-3xl font-bold tracking-tight text-blue-900 dark:text-blue-200">Disclaimer</h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-gray-700 dark:text-gray-300">
        <p>
          <strong>Job Gyaan is a private, independent information portal and is not associated with any government organization.</strong>
        </p>
        <p>
          We aggregate information from official sources to help users find job notifications, results, admit cards, answer keys, syllabi, and admissions updates. While we make reasonable efforts to keep this information current, details may change and we cannot guarantee that every listing is complete or error-free.
        </p>
        <p>
          Users must verify all details—including dates, fees, and eligibility—on the relevant official website or notification before applying or taking any other action. The official source is authoritative.
        </p>
      </div>
    </article>
  )
}
