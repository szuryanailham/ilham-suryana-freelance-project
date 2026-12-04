'use client'

import { useEffect } from 'react'

export default function SectionEntrances() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue

        entry.target.classList.add('content-entrance')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -32px' })

    document.querySelectorAll('[data-section-entrance]').forEach(section => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return null
}
