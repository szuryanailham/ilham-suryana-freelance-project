'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import PostMetadata from './PostMetadata'
import type { PostSummary } from './posts'
import { getImgPath } from '@/utils/image'

function ArticleCard({ post, featured = false }: { post: PostSummary; featured?: boolean }) {
  const Title = featured ? 'h2' : 'h3'

  return (
    <article className="h-full">
      <Link href={`/blog/${post.slug}/`} className={`group h-full overflow-hidden rounded-2xl border border-line bg-surface hover:border-accent ${featured ? 'grid md:grid-cols-2' : 'flex flex-col'}`}>
        <div className={`relative aspect-video overflow-hidden bg-section ${featured ? 'md:aspect-auto md:min-h-72' : ''}`}>
          <Image
            src={getImgPath(post.image)}
            alt=""
            fill
            sizes={featured ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
            className="object-cover"
          />
        </div>
        <div className={featured ? 'self-center p-6 sm:p-8' : 'p-5'}>
          {featured && <p className="mb-2 text-sm font-semibold text-accent">Featured</p>}
          <PostMetadata date={post.date} category={post.category} />
          <Title className={`mt-2 font-bold leading-tight group-hover:text-accent ${featured ? 'text-2xl sm:text-3xl' : 'text-lg'}`}>{post.title}</Title>
          <p className="mt-3 leading-relaxed text-muted">{post.excerpt}</p>
          <span className="mt-4 inline-block text-sm font-semibold text-accent group-hover:underline">Read article <span aria-hidden="true">→</span></span>
        </div>
      </Link>
    </article>
  )
}

export default function BlogList({ posts }: { posts: PostSummary[] }) {
  const [featuredPost, ...otherPosts] = posts
  const categories = [...new Set(posts.map(post => post.category))]
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const keyword = query.trim().toLowerCase()
  const isFiltering = Boolean(keyword || category)
  const articles = isFiltering
    ? posts.filter(post =>
        (!category || post.category === category) &&
        [post.title, post.category, post.excerpt].some(value => value.toLowerCase().includes(keyword)),
      )
    : otherPosts

  return (
    <>
      <section aria-labelledby="blog-title" className="border-b border-line bg-section">
        <div className="page-width py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-4 flex gap-2 text-sm text-muted">
            <Link href="/" className="hover:text-accent hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Blog</span>
          </nav>
          <h1 id="blog-title" className="text-4xl font-bold tracking-tight sm:text-5xl">Blog</h1>
          <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted">
            Practical articles on AI automation and backend development for building web apps and improving business workflows.
          </p>
          <label htmlFor="article-search" className="sr-only">Search articles</label>
          <input
            id="article-search"
            type="search"
            placeholder="Search articles or topics…"
            value={query}
            onChange={event => setQuery(event.target.value)}
            className="mt-6 w-full max-w-lg rounded-xl border border-line bg-surface px-4 py-3 text-ink placeholder:text-muted focus:border-accent"
          />
          <div role="group" aria-label="Filter by topic" className="mt-4 flex flex-wrap gap-2">
            {['', ...categories].map(topic => (
              <button
                key={topic}
                type="button"
                aria-pressed={category === topic}
                onClick={() => setCategory(topic)}
                className={`min-h-10 cursor-pointer rounded-full border border-line px-4 text-sm font-semibold ${category === topic ? 'bg-ink text-surface' : 'bg-surface hover:border-accent hover:text-accent'}`}
              >
                {topic || 'All topics'}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section aria-label="Articles" className="page-width space-y-8 py-10 sm:py-12">
        {!isFiltering && featuredPost && <ArticleCard post={featuredPost} featured />}
        <div>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">{isFiltering ? 'Matching Articles' : 'More Articles'}</h2>
            <p role="status" className="text-sm text-muted">
              {articles.length} {articles.length === 1 ? 'article' : 'articles'}
            </p>
          </div>
          {articles.length ? (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map(post => <li key={post.slug}><ArticleCard post={post} /></li>)}
            </ul>
          ) : (
            <p className="rounded-xl border border-line p-5 text-muted">{isFiltering ? 'No articles match your search. Try a different keyword or topic.' : 'No additional articles yet.'}</p>
          )}
        </div>
      </section>
    </>
  )
}
