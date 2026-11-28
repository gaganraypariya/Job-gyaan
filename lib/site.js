export const CATEGORIES = [
  { key: 'job', label: 'Latest Jobs', href: '/latest-jobs' },
  { key: 'result', label: 'Results', href: '/results' },
  { key: 'admit_card', label: 'Admit Cards', href: '/admit-card' },
  { key: 'answer_key', label: 'Answer Keys', href: '/answer-key' },
  { key: 'syllabus', label: 'Syllabus', href: '/syllabus' },
  { key: 'admission', label: 'Admissions', href: '/admission' },
]
export const CATEGORY_LABELS = Object.fromEntries(CATEGORIES.map(({ key, label }) => [key, label]))
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
export const STATES = ['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal']
export const POPULAR_CATEGORIES = ['railway','banking','police','teaching','defence','central-government']
export function slugify(value = '') { return value.toLowerCase().trim().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') }
export function categoryFromSlug(slug = '') {
  const value = slugify(slug)
  if (['latest-jobs','job','jobs'].includes(value)) return 'job'
  if (['results','result'].includes(value)) return 'result'
  if (['admit-card','admit-cards','admit_card'].includes(value)) return 'admit_card'
  if (['answer-key','answer-keys','answer_key'].includes(value)) return 'answer_key'
  if (['syllabus'].includes(value)) return 'syllabus'
  if (['admission','admissions'].includes(value)) return 'admission'
  return null
}
