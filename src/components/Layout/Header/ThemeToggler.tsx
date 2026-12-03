'use client'

import moon from '@iconify/icons-ion/moon-outline'
import sun from '@iconify/icons-ion/sunny-outline'
import { useTheme } from 'next-themes'
import Icon from '@/components/portfolio/Icon'

export default function ThemeToggler() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      className="grid size-11 cursor-pointer place-items-center justify-self-end rounded-lg border border-line hover:text-accent"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <span className="dark:hidden"><Icon icon={moon} /></span>
      <span className="hidden dark:inline"><Icon icon={sun} /></span>
    </button>
  )
}
