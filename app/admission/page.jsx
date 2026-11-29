import ListingPage from '@/components/listing-page'
export const revalidate = 3600
export default function Admissions(props) { return <ListingPage {...props} title="Latest Admissions" category="admission" description="Admission notifications and application updates from public institutions."/> }
