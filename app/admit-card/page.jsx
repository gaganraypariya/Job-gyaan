import ListingPage from '@/components/listing-page'
export const revalidate = 3600
export default function AdmitCards(props) { return <ListingPage {...props} title="Admit Cards" category="admit_card" description="Government exam admit card and hall ticket updates."/> }
