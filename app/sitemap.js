import { getPublishedJobs } from '@/lib/jobs'
import { SITE_URL } from '@/lib/site'
export default async function sitemap() {
 const { jobs } = await getPublishedJobs({ pageSize: 1000 })
 const fixed = ['', '/latest-jobs','/results','/admit-card','/answer-key','/syllabus','/admission','/search']
 return [...fixed.map((path)=>({url:`${SITE_URL}${path}`,lastModified:new Date(),changeFrequency:'daily',priority:path===''?1:0.7})),...jobs.map((job)=>({url:`${SITE_URL}/job/${job.slug}`,lastModified:new Date(job.updated_at || job.created_at || Date.now()),changeFrequency:'weekly',priority:0.8}))]
}
