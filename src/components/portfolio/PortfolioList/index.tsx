import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@iconify/react/dist/iconify.js'
import { portfolioinfo } from '@/app/api/data'

// Uniform grid of project cards: 1 column on mobile, 2 on tablet, 3 on desktop.
// Images are cropped to the same aspect ratio so every card lines up.
const PortfolioList = ({ showHeading = false }: { showHeading?: boolean }) => {
  const ProjectHeading = showHeading ? 'h3' : 'h4'

  return (
    <section
      id='portfolio'
      aria-labelledby={showHeading ? 'portfolio-heading' : undefined}
      className='scroll-mt-24 md:pb-24 pb-16 pt-8 dark:bg-darkmode'>
      <div className='container mx-auto max-w-7xl px-4 sm:px-6'>
        {showHeading && (
          <div className='mb-8 flex flex-wrap items-center justify-between gap-4'>
            <h2 id='portfolio-heading' className='text-3xl md:text-4xl font-bold text-midnight_text dark:text-white'>
              Portfolio
            </h2>
            <Link href='/portfolio' className='font-medium text-primary underline underline-offset-4'>
              All Projects
            </Link>
          </div>
        )}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
          {portfolioinfo.map((item) => (
            <Link
              key={item.slug}
              href={`/portfolio/${item.slug}`}
              className='group flex flex-col h-full overflow-hidden rounded-lg border border-border dark:border-dark_border bg-white dark:bg-darklight hover:shadow-lg hover:-translate-y-1 transition-all duration-300'>
              <div className='relative aspect-[16/10] overflow-hidden'>
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes='(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
                  className='object-cover object-top group-hover:scale-105 transition-transform duration-500'
                />
              </div>
              <div className='flex flex-col flex-1 p-6'>
                <ProjectHeading className='text-xl font-bold text-midnight_text dark:text-white group-hover:text-primary transition-colors duration-300'>
                  {item.title}
                </ProjectHeading>
                <p className='mt-2 text-base text-secondary dark:text-white/50'>
                  {item.info}
                </p>
                <span className='mt-auto pt-4 inline-flex items-center gap-1 text-sm font-medium text-primary'>
                  View details
                  <Icon
                    icon='mdi:arrow-right'
                    className='text-base group-hover:translate-x-1 transition-transform duration-300'
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PortfolioList
