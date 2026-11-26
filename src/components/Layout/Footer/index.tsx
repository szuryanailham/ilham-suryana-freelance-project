import React, { FC } from 'react'
import Link from 'next/link'
import { WHATSAPP_URL } from '@/utils/contact'

const Footer: FC = () => {
  return (
    <footer className='bg-darkmode relative z-1 border-t border-dark_border px-6'>
      <div className='container mx-auto max-w-6xl px-4'>
        <div className='grid md:grid-cols-12 grid-cols-1 sm:grid-cols-12'>
          <div className='md:col-span-4 sm:col-span-6 col-span-12 sm:border-r border-b border-solid border-dark_border flex items-center sm:border-b-0 sm:min-h-25 py-10 shrink-0 '>
            <div className='sm:content-normal sm:text-start text-center content-center sm:w-auto w-full'>
              <Link href='/' className='md:block flex justify-center'>
                <span className='text-2xl font-bold text-white'>Suryana</span>
              </Link>
              <h2 className='text-white py-10 text-2xl sm:text-3xl md:text-4xl leading-tight font-bold'>
                Let's work together
              </h2>
              <Link
                href={WHATSAPP_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='px-9 py-3 rounded-lg bg-primary text-white hover:bg-blue-700 hover:shadow-none'>
                Contact Me
              </Link>
            </div>
          </div>
          <div className='md:col-span-4 sm:col-span-6 col-span-12 sm:flex items-center sm:min-h-25 py-10 justify-center shrink-0 md:border-r border-b sm:border-b-0 border-solid border-dark_border'>
            <div className='flex flex-col md:items-start items-center'>
              <span className='text-lg font-bold text-white pb-4 inline-block'>
                Support
              </span>
              <div className='pb-5 flex flex-col gap-1'>
                <p className='text-sm sm:text-base font-bold text-white'>
                  Phone
                </p>
                <Link
                  href='tel:+6285853438903'
                  className='text-base sm:text-lg md:text-xl text-white/50 hover:text-white break-words'>
                  +62 858-5343-8903
                </Link>
              </div>
              <div className='flex flex-col gap-1'>
                <p className='text-sm sm:text-base font-bold text-white'>
                  Email
                </p>
                <Link
                  href='mailto:szuryanailham090102@gmail.com'
                  className='text-sm sm:text-base md:text-lg text-white/50 hover:text-white break-words'>
                  szuryanailham090102@gmail.com
                </Link>
              </div>
              <div>
                <ul className='flex items-center gap-3 mt-[1.875rem]'>
                  <li className='group'>
                    <Link
                      href='https://www.linkedin.com/in/ilhamsuryana/'
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label='LinkedIn'>
                      <svg
                        width='22'
                        height='23'
                        viewBox='0 0 22 23'
                        fill='#A3BBD1'
                        xmlns='http://www.w3.org/2000/svg'
                        className='group-hover:fill-primary'>
                        <g clipPath='url(#clip0_1_347)'>
                          <path d='M20.4133 0H1.58665C0.710327 0 0 0.742615 0 1.65878V21.3412C0 22.2574 0.710327 23 1.58665 23H20.4133C21.2897 23 22 22.2574 22 21.3412V1.65878C22 0.742615 21.2897 0 20.4133 0ZM7.80353 17.3848H5.12453V8.95858H7.80353V17.3848ZM6.46411 7.80798H6.44666C5.54767 7.80798 4.96625 7.161 4.96625 6.35241C4.96625 5.52557 5.56546 4.89648 6.4819 4.89648C7.39835 4.89648 7.96231 5.52557 7.97977 6.35241C7.97977 7.161 7.39835 7.80798 6.46411 7.80798ZM17.4634 17.3848H14.7848V12.877C14.7848 11.7441 14.3969 10.9715 13.4276 10.9715C12.6875 10.9715 12.2468 11.4926 12.0531 11.9957C11.9822 12.1758 11.965 12.4274 11.965 12.6792V17.3848H9.28612C9.28612 17.3848 9.3212 9.7491 9.28612 8.95858H11.965V10.1516C12.321 9.57748 12.9579 8.76082 14.3793 8.76082C16.1418 8.76082 17.4634 9.96511 17.4634 12.5532V17.3848Z' />
                        </g>
                        <defs>
                          <clipPath id='clip0_1_347'>
                            <rect width='22' height='23' fill='white' />
                          </clipPath>
                        </defs>
                      </svg>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className='md:col-span-4 col-span-12 border-t md:border-none border-solid border-dark_border sm:flex items-center justify-end md:min-h-25 py-10 shrink-0'>
            <div className='md:w-3/4 w-full sm:text-start text-center'>
              <span className='font-bold text-white pb-4 inline-block text-lg sm:text-xl'>
                Let's connect
              </span>
              <p className='text-MistyBlue text-base pb-7 text-white/50'>
                Open to backend engineering roles, especially in banking and fintech.
              </p>
              <div className='flex flex-wrap gap-3 sm:justify-start justify-center'>
                <Link
                  href='https://www.linkedin.com/in/ilhamsuryana/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='px-6 py-3 rounded-lg bg-primary text-white hover:bg-blue-700 hover:shadow-none'>
                  LinkedIn
                </Link>
                <Link
                  href='mailto:szuryanailham090102@gmail.com'
                  className='px-6 py-3 rounded-lg border border-solid border-dark_border text-white hover:border-primary hover:text-primary'>
                  Email Me
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='text-center gap-4 md:gap-0 flex-wrap p-7 border-t border-solid border-dark_border'>
        <div>
          <ul className='flex justify-center mb-4 items-center sm:gap-7 gap-3'>
            <li className='text-base text-white/50'>
              <Link href='/#about' className='hover:text-primary'>
                About
              </Link>
            </li>
            <li className='text-base text-white/50'>
              <Link href='/#services' className='hover:text-primary'>
                Services
              </Link>
            </li>
            <li className='text-base text-white/50'>
              <Link href='/portfolio' className='hover:text-primary'>
                Portfolio
              </Link>
            </li>
            <li className='text-base text-white/50'>
              <Link href='/blog' className='hover:text-primary'>
                Blog
              </Link>
            </li>
            <li className='text-base text-white/50'>
              <Link href={WHATSAPP_URL} target='_blank' rel='noopener noreferrer' className='hover:text-primary'>
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className='text-base text-white/50'>
            © {new Date().getFullYear()} Ilham Suryana. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
