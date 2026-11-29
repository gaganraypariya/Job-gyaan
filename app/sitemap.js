import { createSupabaseServerClient } from '@/lib/supabase-server'
import { CATEGORIES, POPULAR_CATEGORIES, slugify } from '@/lib/site'

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://jobgyaan.vercel.app').replace(/\/$/, '')
const PAGE_SIZE = 1000

async function fetchAllPublishedJobs(supabase, columns) {
  const rows = []

  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from('jobs')
      .select(columns)
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .range(from, from + PAGE_SIZE - 1)

    if (error) {
      console.error('Unable to fetch sitemap jobs:', error.message)
      return []
    }

    rows.push(...(data || []))
    if (!data || data.length < PAGE_SIZE) return rows
  }
}

function sitemapEntry(path, options = {}) {
  return {
    url: `${SITE_URL}${path}`,
    lastModified: options.lastModified || new Date(),
    changeFrequency: options.changeFrequency || 'weekly',
    priority: options.priority ?? 0.7,
  }
}

export default async function sitemap() {
  const supabase = await createSupabaseServerClient()
  const [jobs, categoryAndQualificationRows] = supabase
    ? await Promise.all([
        fetchAllPublishedJobs(supabase, 'slug,updated_at'),
        fetchAllPublishedJobs(supabase, 'category,qualification'),
      ])
    : [[], []]

  const categoryPaths = new Set([
    ...CATEGORIES.map(({ href }) => href),
    ...POPULAR_CATEGORIES.map((category) => `/category/${category}`),
  ])
  const databaseCategories = new Set(categoryAndQualificationRows.map(({ category }) => category).filter(Boolean))
  const qualifications = new Set(categoryAndQualificationRows.map(({ qualification }) => qualification).filter(Boolean))

  // Include category values from Supabase, while preserving the site's canonical
  // listing routes for the built-in job categories.
  for (const category of databaseCategories) {
    const builtIn = CATEGORIES.find(({ key }) => key === category)
    categoryPaths.add(builtIn?.href || `/category/${slugify(category)}`)
  }

  return [
    sitemapEntry('', { changeFrequency: 'daily', priority: 1 }),
    sitemapEntry('/about'),
    sitemapEntry('/privacy-policy'),
    sitemapEntry('/disclaimer'),
    ...Array.from(categoryPaths, (path) => sitemapEntry(path, { changeFrequency: 'daily', priority: 0.8 })),
    ...Array.from(qualifications, (qualification) =>
      sitemapEntry(`/qualification/${encodeURIComponent(qualification)}`, { changeFrequency: 'daily', priority: 0.6 }),
    ),
    ...jobs
      .filter(({ slug }) => slug)
      .map(({ slug, updated_at }) => sitemapEntry(`/job/${encodeURIComponent(slug)}`, {
        lastModified: updated_at ? new Date(updated_at) : new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
      })),
  ]
}
