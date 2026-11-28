import { getPublishedJobs } from '@/lib/jobs'
import JobSection from '@/components/job-section'
export default async function UpcomingPage() {
 const { jobs } = await getPublishedJobs({ category: 'job', pageSize: 100 })
 const upcoming = jobs.filter((job)=>job.start_date && new Date(job.start_date) > new Date())
 return <div className="page-wrap"><div className="hero"><h1>Upcoming Government Jobs</h1><p>Published opportunities with a future start date.</p></div><JobSection title="Upcoming Government Jobs" jobs={upcoming}/></div>
}
