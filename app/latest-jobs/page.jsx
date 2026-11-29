import ListingPage from '@/components/listing-page'
export const revalidate = 3600
export default function LatestJobs(props) { return <ListingPage {...props} title="Latest Government Jobs" category="job" description="Latest government recruitment notifications from central and state departments."/> }
