import ListingPage from '@/components/listing-page'
import { STATES, slugify } from '@/lib/site'
import { notFound } from 'next/navigation'

export const revalidate = 3600

export default async function StatePage({ params, searchParams }) {
  const { slug } = await params
  const state = STATES.find((item) => slugify(item) === slug)
  if (!state) notFound()
  return <ListingPage title={`${state} Government Jobs`} description={`Latest published government job notifications for ${state}.`} state={state} searchParams={searchParams} />
}
