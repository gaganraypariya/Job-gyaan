export const metadata = {
  title: 'About Us',
  description: 'Learn about Fast Job Alert, an independent portal sharing job, result, admit card and education-related updates.',
}

export default function AboutPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-blue-900">About Fast Job Alert</h1>
      <div className="mt-6 space-y-4 text-gray-700 leading-7">
        <p>Fast Job Alert is an independent information portal that brings together updates about recruitment opportunities, examination results, admit cards, answer keys, syllabi and admissions.</p>
        <p>We aim to make these updates easier to find and understand. We are a private website and are not affiliated with any government department, agency, commission or institution.</p>
        <p>Information on this site is provided for general guidance. Please check the relevant official notification or website for the latest, complete and authoritative details before taking action.</p>
      </div>
    </article>
  )
}
