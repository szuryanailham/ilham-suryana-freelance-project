import Image from 'next/image'
import { skillGroups } from '@/app/api/data'
import { getImgPath } from '@/utils/image'

const Progresswork = ({ isColorMode }: { isColorMode: boolean }) => {
  return (
    <section
      className={`scroll-mt-25 ${
        isColorMode
          ? 'dark:bg-darklight bg-section'
          : 'dark:bg-darkmode bg-white'
      }`}
      id='about'>
      <div className='container mx-auto max-w-6xl px-4'>
        <div className='grid md:grid-cols-12 items-center gap-7'>
          <div className='md:col-span-6'>
            <Image
              src={getImgPath('/images/work-progress/progress-work.svg')}
              alt='logo'
              width={375}
              height={0}
              quality={100}
              style={{ width: '100%', height: 'auto' }}
              className='md:block hidden'
            />
          </div>
          <div
            className='md:col-span-6'
            data-aos='fade-left'
            data-aos-delay='200'
            data-aos-duration='1000'>
            <div className='flex gap-2 items-center'>
              <span className='w-3 h-3 rounded-full bg-success'></span>
              <span className='font-medium text-midnight_text text-sm dark:text-white/50'>
                skills & expertise
              </span>
            </div>
            <h2 className='pt-9 pb-8 text-midnight_text font-bold dark:text-white text-4xl'>
              Backend and Full-Stack Development
            </h2>
            <dl className='grid gap-5 sm:grid-cols-2'>
              {skillGroups.map(({ title, description }) => (
                <div key={title}>
                  <dt className='font-semibold text-midnight_text dark:text-white'>{title}</dt>
                  <dd className='mt-1 text-base text-grey dark:text-white/70'>{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Progresswork
