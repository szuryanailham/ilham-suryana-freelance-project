import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { toString } from 'mdast-util-to-string'
import Markdown from 'react-markdown'
import remarkParse from 'remark-parse'
import { unified } from 'unified'
import { getProjectInquiryUrl, name, portrait, siteUrl, specialty } from '@/components/portfolio/content'
import PostMetadata from '@/components/portfolio/PostMetadata'
import { getPostBySlug, getPostSlugs, getPostSummaries } from '@/components/portfolio/posts'
import ShareArticle from '@/components/portfolio/ShareArticle'
import { getImgPath } from '@/utils/image'

type BlogPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return getPostSlugs().map(slug => ({ slug }))
}

async function getPost(params: BlogPageProps['params']) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()
  return post
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug, title, excerpt, image, date } = await getPost(params)
  const url = `/blog/${slug}/`

  return {
    title: `${title} | ${name}`,
    description: excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title,
      description: excerpt,
      publishedTime: date,
      images: [{ url: image, alt: title }],
    },
  }
}

export default async function BlogPost({ params }: BlogPageProps) {
  const { slug, title, image, date, category, excerpt, body, contactLabel, inquiryTopic } = await getPost(params)
  const relatedPosts = getPostSummaries().filter(post => post.slug !== slug).slice(0, 2)
  const usedIds = new Set<string>()
  const headings = unified().use(remarkParse).parse(body).children
    .filter(node => node.type === 'heading' && node.depth === 2)
    .map(node => {
      const heading = toString(node)
      const line = node.position?.start.line
      const base = heading.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'section'
      let id = base
      let suffix = 2
      while (usedIds.has(id)) id = `${base}-${suffix++}`
      usedIds.add(id)
      return { heading, id, line }
    })
  const headingIds = new Map(headings.map(({ line, id }) => [line, id]))

  return (
    <main>
      <article aria-labelledby="post-title">
        <header className="relative border-b border-line bg-section">
          <div className="page-width py-10 sm:py-14 lg:py-16">
            <div className="space-y-5 lg:w-1/2 lg:pr-10">
              <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-muted">
                <Link href="/" className="hover:text-accent hover:underline">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/blog/" className="hover:text-accent hover:underline">Blog</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{category}</span>
              </nav>
              <h1 id="post-title" className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">{title}</h1>
              <PostMetadata date={date} category={category} />
              <p className="max-w-xl text-lg leading-relaxed text-muted">{excerpt}</p>
              <div className="flex items-center gap-3">
                <Image src={getImgPath(portrait)} alt="" width={44} height={44} className="rounded-full" />
                <div>
                  <p className="font-semibold">{name}</p>
                  <p className="text-sm text-muted">{specialty}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative aspect-video overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2">
            <Image src={getImgPath(image)} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </header>

        <div className="page-width grid gap-8 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)_minmax(0,0.75fr)]">
          {headings.length ? <nav aria-labelledby="contents-heading" className="self-start rounded-xl border border-line p-4 lg:sticky lg:top-24 lg:rounded-none lg:border-y-0 lg:border-e-0 lg:py-0">
            <h2 id="contents-heading" className="text-xs font-semibold tracking-wide text-muted uppercase">On this page</h2>
            <ul className="mt-3 space-y-3 text-sm">
              {headings.map(({ id, heading }) => (
                <li key={id}><a href={`#${id}`} className="hover:text-accent hover:underline">{heading}</a></li>
              ))}
            </ul>
          </nav> : <div className="hidden lg:block" />}
          <div className="min-w-0 space-y-8">
            <div className="space-y-4 text-lg leading-relaxed text-muted [&_a]:text-accent [&_a]:underline [&_blockquote]:border-s-2 [&_blockquote]:border-line [&_blockquote]:ps-4 [&_h1]:mt-8 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:ps-6 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-section [&_pre]:p-4 [&_pre]:text-sm [&_ul]:list-disc [&_ul]:ps-6">
              <Markdown
                skipHtml
                components={{
                  h2: ({ node, children }) => (
                    <h2 id={headingIds.get(node?.position?.start.line)} className="scroll-mt-24 tracking-tight text-ink">
                      {children}
                    </h2>
                  ),
                  img: ({ src, alt, title: caption }) =>
                    typeof src === 'string' && src ? (
                      // Markdown images do not have intrinsic dimensions in their source.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={getImgPath(src)} alt={alt ?? ''} title={caption} loading="lazy" decoding="async" className="my-4 rounded-xl" />
                    ) : null,
                }}
              >
                {body}
              </Markdown>
            </div>
            <aside aria-label="About the author" className="flex items-start gap-4 rounded-2xl bg-section p-5 sm:p-6">
              <Image src={getImgPath(portrait)} alt="" width={56} height={56} className="rounded-full" />
              <div>
                <p className="text-sm text-muted">Written by</p>
                <Link href="/" className="font-bold hover:text-accent hover:underline">{name}</Link>
                <p className="mt-1 text-sm leading-relaxed text-muted">{specialty}</p>
              </div>
            </aside>
          </div>
          <aside aria-label="Share this article" className="lg:sticky lg:top-24 lg:self-start">
            <ShareArticle url={new URL(`/blog/${slug}/`, siteUrl).href} title={title} />
          </aside>
        </div>
      </article>

      <div className="page-width pb-10 sm:pb-14">
        <section aria-labelledby="article-contact" className="footer-theme flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-darkmode p-6 text-white sm:p-8">
          <div>
            <h2 id="article-contact" className="text-xl font-bold">{contactLabel}</h2>
            <p className="mt-2 text-white/80">Tell me what you want to build or automate.</p>
          </div>
          <a href={getProjectInquiryUrl(inquiryTopic)} className="inline-flex min-h-11 items-center rounded-lg bg-white px-5 py-2 font-semibold text-slate-900 hover:bg-slate-100">
            Chat on WhatsApp
          </a>
        </section>
      </div>

      <section aria-labelledby="related-articles" className="border-t border-line bg-section">
        <div className="page-width py-10 sm:py-12">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="related-articles" className="text-2xl font-bold">Related Articles</h2>
            <Link href="/blog/" className="text-sm font-semibold text-accent hover:underline">All Articles</Link>
          </div>
          <ul className="grid gap-5 md:grid-cols-2">
            {relatedPosts.map(post => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}/`} className="group grid h-full overflow-hidden rounded-xl border border-line bg-surface hover:border-accent sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                  <div className="relative aspect-video overflow-hidden bg-section sm:aspect-auto sm:min-h-32">
                    <Image src={getImgPath(post.image)} alt="" fill sizes="(min-width: 768px) 180px, (min-width: 640px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-4">
                    <PostMetadata date={post.date} category={post.category} />
                    <h3 className="mt-1 font-bold group-hover:text-accent">{post.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
