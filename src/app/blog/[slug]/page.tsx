import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { name, posts } from '@/components/portfolio/content'
import PostMetadata from '@/components/portfolio/PostMetadata'
import { getImgPath } from '@/utils/image'

type BlogPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }))
}

async function getPost(params: BlogPageProps['params']) {
  const { slug } = await params
  const post = posts.find(post => post.slug === slug)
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
  const { title, image, date, category, excerpt, body } = await getPost(params)

  return (
    <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <Link href="/#blog" className="mb-5 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">
        Back to Blog
      </Link>
      <article aria-labelledby="post-title">
        <header className="space-y-4">
          <PostMetadata date={date} category={category} />
          <h1 id="post-title" className="text-3xl leading-tight font-bold tracking-tight sm:text-5xl">{title}</h1>
          <p className="text-lg leading-relaxed text-muted">{excerpt}</p>
        </header>
        <div className="relative my-8 aspect-video overflow-hidden rounded-2xl border border-line bg-section">
          <Image
            src={getImgPath(image)}
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 704px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
            className="object-cover"
          />
        </div>
        <p className="leading-relaxed">{body}</p>
      </article>
    </main>
  )
}
