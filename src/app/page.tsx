import Image from 'next/image'
import Link from 'next/link'
import chevronDown from '@iconify/icons-ion/chevron-down'
import externalLink from '@iconify/icons-ion/open-outline'
import Icon from '@/components/portfolio/Icon'
import PostMetadata from '@/components/portfolio/PostMetadata'
import SectionEntrances from '@/components/portfolio/SectionEntrances'
import SocialLinks from '@/components/portfolio/SocialLinks'
import { experience, getProjectInquiryUrl, introduction, name, portrait, projects, specialty } from '@/components/portfolio/content'
import { getPostSummaries } from '@/components/portfolio/posts'
import { getImgPath } from '@/utils/image'

export default function Home() {
  const posts = getPostSummaries().slice(0, 2)

  return (
    <main>
      <section id="home" aria-labelledby="intro-heading" className="bg-surface">
        <div className="page-width grid items-center gap-10 py-14 md:grid-cols-[1fr_0.8fr] md:gap-14 md:py-20 lg:py-24">
          <div className="content-entrance">
            <h1 id="intro-heading" className="text-5xl leading-tight font-bold tracking-tight sm:text-6xl lg:text-7xl">
              {name}
            </h1>
            <p className="mt-3 text-xl font-semibold text-accent sm:text-2xl">{specialty}</p>
            <p className="mt-5 mb-7 max-w-md text-lg leading-relaxed text-muted">{introduction}</p>
            <a href={getProjectInquiryUrl()} className="mb-4 inline-flex min-h-11 items-center rounded-lg border border-current/20 px-4 font-semibold text-accent hover:underline">
              Discuss Your Project
            </a>
            <SocialLinks />
          </div>
          <Image
            src={getImgPath(portrait)}
            alt={name}
            width={880}
            height={880}
            priority
            sizes="(min-width: 768px) 440px, (min-width: 480px) 384px, calc(100vw - 40px)"
            className="content-entrance portrait-entrance aspect-square w-full max-w-96 rounded-3xl object-cover md:max-w-[440px] md:justify-self-end"
          />
        </div>
      </section>

      <section id="experience" aria-labelledby="experience-heading" className="bg-section">
        <div data-section-entrance className="section-layout">
          <h2 id="experience-heading" className="section-heading">Experience</h2>
          <ol className="border-s border-line">
            {experience.map(({ role, company, period, description }) => (
              <li key={company} className="relative ps-6 pb-4 last:pb-0">
                <span aria-hidden="true" className="absolute top-4 -start-1 size-2 rounded-full bg-primary" />
                <details name="experience" className="animated-disclosure group">
                  <summary className="flex cursor-pointer list-none items-start gap-3 rounded-md py-2 hover:text-accent [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <span className="text-lg font-semibold">{role}</span>
                        {period && <span className="text-sm text-muted">{period}</span>}
                      </span>
                      <span className="mt-1 block text-sm font-medium text-accent">{company}</span>
                    </span>
                    <span className="mt-1 shrink-0 text-muted group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-200">
                      <Icon icon={chevronDown} />
                    </span>
                  </summary>
                  <p className="max-w-xl pb-2 leading-relaxed text-muted">{description}</p>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-heading" className="bg-surface">
        <div data-section-entrance className="section-layout">
          <h2 id="projects-heading" className="section-heading">Selected Projects</h2>
          <ul className="grid gap-5 sm:grid-cols-2">
            {projects.map(({ name, image, stack, description, href }) => (
              <li key={name} className="flex flex-col rounded-xl border border-line hover:border-accent">
                <a href={href} className="group flex flex-1 flex-col rounded-t-xl">
                  <div className="relative aspect-video overflow-hidden rounded-t-xl border-b border-line bg-section">
                    <Image
                      src={getImgPath(image)}
                      alt=""
                      fill
                      sizes="(min-width: 1152px) 348px, (min-width: 768px) 32vw, (min-width: 640px) 45vw, calc(100vw - 40px)"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-3 p-4">
                    <div>
                      <h3 className="font-semibold group-hover:text-accent">{name}</h3>
                      <p className="mt-1 text-sm text-muted">{stack}</p>
                    </div>
                    <span className="text-muted group-hover:text-accent">
                      <Icon icon={externalLink} />
                    </span>
                  </div>
                </a>
                <details name="projects" className="animated-disclosure group border-t border-line">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-b-xl px-4 text-sm font-medium text-muted hover:text-accent [&::-webkit-details-marker]:hidden">
                    <span>About this project<span className="sr-only">: {name}</span></span>
                    <span className="shrink-0 group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-200">
                      <Icon icon={chevronDown} />
                    </span>
                  </summary>
                  <p className="px-4 pb-4 text-sm leading-relaxed text-muted">{description}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="blog" aria-labelledby="blog-heading" className="bg-section">
        <div data-section-entrance className="section-layout">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="blog-heading" className="section-heading">Blog</h2>
            <Link href="/blog/" className="text-sm font-semibold text-accent hover:underline">View All Articles</Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {posts.map(({ slug, title, image, date, category, excerpt }) => (
              <article key={slug}>
                <Link href={`/blog/${slug}/`} className="group block rounded-xl">
                  <div className="relative mb-4 aspect-video overflow-hidden rounded-xl border border-line bg-surface">
                    <Image
                      src={getImgPath(image)}
                      alt=""
                      fill
                      sizes="(min-width: 1152px) 342px, (min-width: 768px) 32vw, (min-width: 640px) 45vw, calc(100vw - 40px)"
                      className="object-cover"
                    />
                  </div>
                  <PostMetadata date={date} category={category} />
                  <h3 className="mt-2 text-lg font-semibold group-hover:text-accent">{title}</h3>
                  <p className="mt-2 line-clamp-2 leading-relaxed text-muted">{excerpt}</p>
                  <span className="mt-3 inline-flex min-h-10 items-center text-sm font-semibold text-accent group-hover:underline">
                    Read Article
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-heading" className="bg-surface">
        <div data-section-entrance className="page-width py-12 sm:py-16">
          <div className="footer-theme flex flex-col gap-6 rounded-3xl bg-darkmode p-6 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 id="contact-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
                Let’s Discuss Your Project
              </h2>
              <p className="mt-3 leading-relaxed text-white/80">
                Tell me what you want to build or which workflow you want to automate. Reach out by email or WhatsApp to discuss your project.
              </p>
            </div>
            <a
              href={getProjectInquiryUrl()}
              className="inline-flex min-h-11 w-fit shrink-0 items-center justify-center rounded-lg bg-white px-5 py-3 font-semibold text-slate-900 hover:bg-slate-100"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
      <SectionEntrances />
    </main>
  )
}
