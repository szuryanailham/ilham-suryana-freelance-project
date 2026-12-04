import type { Metadata } from 'next'
import BlogList from '@/components/portfolio/BlogList'
import { getProjectInquiryUrl, name } from '@/components/portfolio/content'
import { getPostSummaries } from '@/components/portfolio/posts'

const title = `Blog | ${name}`
const description = 'Practical articles on AI automation and backend development by Ilham Suryana.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/blog/' },
  openGraph: { type: 'website', title, description, url: '/blog/' },
}

export default function BlogPage() {
  return (
    <main>
      <BlogList posts={getPostSummaries()} />
      <div className="page-width pb-12 sm:pb-16">
        <section aria-labelledby="blog-contact" className="footer-theme flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-darkmode p-6 text-white sm:p-8">
          <div>
            <h2 id="blog-contact" className="text-xl font-bold">Need a website or want to automate a workflow?</h2>
            <p className="mt-2 text-white/80">Tell me what you want to build or automate.</p>
          </div>
          <a href={getProjectInquiryUrl()} className="inline-flex min-h-11 items-center rounded-lg bg-white px-5 py-2 font-semibold text-slate-900 hover:bg-slate-100">
            Chat on WhatsApp
          </a>
        </section>
      </div>
    </main>
  )
}
