'use client'

import closeIcon from '@iconify/icons-ion/close-outline'
import menuIcon from '@iconify/icons-ion/menu-outline'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import Icon from '@/components/portfolio/Icon'
import ThemeToggler from './ThemeToggler'

const navigation = [
  ['Home', '#home'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Blog', 'blog/'],
  ['Contact', '#contact'],
]

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ul className={onNavigate ? 'grid gap-1' : 'flex items-center gap-x-7'}>
      {navigation.map(([label, href]) => (
        <li key={href}>
          <Link
            className={onNavigate
              ? 'flex min-h-12 items-center rounded-lg px-3 font-medium hover:bg-section hover:text-accent'
              : 'inline-flex min-h-9 items-center text-sm font-medium text-muted hover:text-accent'}
            href={`/${href}`}
            onClick={onNavigate}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default function Header() {
  const menuRef = useRef<HTMLDialogElement>(null)

  function closeMenu() {
    menuRef.current?.close()
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 48rem)')

    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) closeMenu()
    }

    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-surface">
      <div className="page-width site-header-content grid grid-cols-[1fr_auto] items-center gap-x-5 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/#home" className="w-fit text-2xl font-bold tracking-tight">Suryana</Link>
        <nav aria-label="Main navigation" className="hidden md:block">
          <NavigationLinks />
        </nav>
        <div className="flex items-center gap-2 justify-self-end">
          <ThemeToggler />
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-controls="mobile-menu"
            className="grid size-11 cursor-pointer place-items-center rounded-lg border border-line hover:text-accent md:hidden"
            onClick={() => menuRef.current?.showModal()}
          >
            <Icon icon={menuIcon} />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        id="mobile-menu"
        aria-labelledby="mobile-menu-title"
        className="mobile-menu fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(20rem,90vw)] max-w-none border-s border-line bg-surface text-ink"
        onClick={event => {
          if (event.target === event.currentTarget) closeMenu()
        }}
      >
        <div className="min-h-full p-5">
          <div className="mb-4 flex items-center justify-between gap-4 border-b border-line pb-4">
            <h2 id="mobile-menu-title" className="text-xl font-bold">Menu</h2>
            <button
              type="button"
              aria-label="Close menu"
              className="grid size-11 cursor-pointer place-items-center rounded-lg border border-line hover:text-accent"
              onClick={closeMenu}
            >
              <Icon icon={closeIcon} />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            <NavigationLinks onNavigate={closeMenu} />
          </nav>
        </div>
      </dialog>
    </header>
  )
}
