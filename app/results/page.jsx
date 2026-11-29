import ListingPage from '@/components/listing-page'
export const revalidate = 3600
export default function Results(props) { return <ListingPage {...props} title="Latest Results" category="result" description="Recently published government exam results and score updates."/> }
