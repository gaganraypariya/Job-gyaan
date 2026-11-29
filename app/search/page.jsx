import ListingPage from '@/components/listing-page'
export const revalidate = 3600
export default function SearchPage(props) { return <ListingPage {...props} title="Search Government Jobs" description="Search by job title, organization, qualification, state or category."/> }
