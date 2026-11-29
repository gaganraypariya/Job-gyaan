import ListingPage from '@/components/listing-page'
export const revalidate = 3600
export default function AnswerKeys(props) { return <ListingPage {...props} title="Answer Keys" category="answer_key" description="Official answer key updates and objection-window information."/> }
