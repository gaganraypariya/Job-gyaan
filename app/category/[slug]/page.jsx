import ListingPage from '@/components/listing-page'
import { POPULAR_CATEGORIES, slugify } from '@/lib/site'
import { notFound } from 'next/navigation'
export const dynamic = 'force-dynamic'
export default async function CategoryPage({ params, searchParams }) {
 const { slug } = await params
 if (!POPULAR_CATEGORIES.includes(slug)) notFound()
 const label = slug.split('-').map((word) => word[0].toUpperCase()+word.slice(1)).join(' ')
 return <ListingPage title={`${label} Jobs`} description={`Explore published ${label.toLowerCase()} recruitment updates.`} term={slug === 'central-government' ? 'central' : label} searchParams={searchParams}/>
}
