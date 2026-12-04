'use client'

import linkedin from '@iconify/icons-ion/logo-linkedin'
import whatsapp from '@iconify/icons-ion/logo-whatsapp'
import link from '@iconify/icons-ion/link-outline'
import { useState } from 'react'
import Icon from './Icon'

const actionClass = 'grid size-11 shrink-0 place-items-center rounded-full border border-line hover:border-accent hover:text-accent'

export default function ShareArticle({ url, title }: { url: string; title: string }) {
  const [status, setStatus] = useState('')
  const encodedUrl = encodeURIComponent(url)
  const networks = [
    { label: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`, icon: whatsapp },
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, icon: linkedin },
    { label: 'X', href: `https://x.com/intent/post?url=${encodedUrl}&text=${encodeURIComponent(title)}` },
  ]

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setStatus('Link copied.')
    } catch {
      setStatus('Copy the link from your address bar.')
    }
  }

  return (
    <div>
      <p className="text-xs font-semibold tracking-wide text-muted uppercase">Share</p>
      <div className="mt-2 flex flex-wrap gap-2 lg:flex-col">
        {networks.map(({ label, href, icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${label}`} title={`Share on ${label}`} className={actionClass}>
            {icon ? <Icon icon={icon} /> : <span aria-hidden="true" className="text-xl leading-none">𝕏</span>}
          </a>
        ))}
        <button type="button" onClick={copyLink} aria-label="Copy article link" title="Copy article link" className={`${actionClass} cursor-pointer`}>
          <Icon icon={link} />
        </button>
      </div>
      <p role="status" className="mt-2 text-xs text-muted">{status}</p>
    </div>
  )
}
