import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { parse } from 'yaml'

const postsDirectory = path.join(process.cwd(), 'markdown', 'Blog')
const frontMatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/

export type PostSummary = {
  slug: string
  title: string
  date: string
  category: string
  excerpt: string
  image: string
}

type Post = PostSummary & {
  body: string
  contactLabel: string
  inquiryTopic?: string
}

function readPost(filename: string): Post {
  const source = readFileSync(path.join(postsDirectory, filename), 'utf8')
  const header = frontMatter.exec(source)
  if (!header) throw new Error(`${filename}: missing YAML front matter.`)

  const data: unknown = parse(header[1])
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new Error(`${filename}: expected a YAML mapping.`)
  }

  const fields = data as Record<string, unknown>
  function requiredField(key: string) {
    const value = fields[key]
    if (typeof value !== 'string' || !value.trim()) {
      throw new Error(`${filename}: "${key}" must be a non-empty string.`)
    }
    return value.trim()
  }

  const date = requiredField('date')
  const timestamp = new Date(date)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(timestamp.valueOf()) || timestamp.toISOString().slice(0, 10) !== date) {
    throw new Error(`${filename}: "date" must be a valid date in YYYY-MM-DD format.`)
  }

  const image = requiredField('image')
  if (!/^\/(?!\/)[^\\]+$/.test(image) && !/^https:\/\/[^\s/]+/.test(image)) {
    throw new Error(`${filename}: "image" must be a local path or an HTTPS URL.`)
  }

  return {
    slug: filename.slice(0, -3),
    title: requiredField('title'),
    date,
    category: requiredField('category'),
    excerpt: requiredField('excerpt'),
    image,
    body: source.slice(header[0].length).trim(),
    contactLabel: typeof fields.contactLabel === 'string' && fields.contactLabel.trim() ? fields.contactLabel : 'Discuss Your Project',
    inquiryTopic: typeof fields.inquiryTopic === 'string' && fields.inquiryTopic.trim() ? fields.inquiryTopic : undefined,
  }
}

export function getPostSlugs() {
  return readdirSync(postsDirectory)
    .filter(filename => /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(filename))
    .map(filename => filename.slice(0, -3))
}

export function getPostBySlug(slug: string) {
  if (!getPostSlugs().includes(slug)) return undefined
  return readPost(`${slug}.md`)
}

export function getPostSummaries(): PostSummary[] {
  return getPostSlugs()
    .map(slug => {
      const { title, date, category, excerpt, image } = readPost(`${slug}.md`)
      return { slug, title, date, category, excerpt, image }
    })
    .sort((first, second) => second.date.localeCompare(first.date))
}
