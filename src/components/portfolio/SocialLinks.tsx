import github from '@iconify/icons-ion/logo-github'
import linkedin from '@iconify/icons-ion/logo-linkedin'
import mail from '@iconify/icons-ion/mail-outline'
import whatsapp from '@iconify/icons-ion/logo-whatsapp'
import Icon from './Icon'
import { whatsappUrl } from './content'

const links = [
  { label: 'GitHub', href: 'https://github.com/szuryanailham', icon: github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ilhamsuryana/', icon: linkedin },
  { label: 'Email', href: 'mailto:szuryanailham090102@gmail.com', icon: mail },
  { label: 'WhatsApp', href: whatsappUrl, icon: whatsapp },
]

export default function SocialLinks({ showLabels = false }: { showLabels?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Social and contact links">
      {links.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-current/20 px-3 text-sm font-medium hover:text-accent"
            href={href}
            aria-label={label}
          >
            <Icon icon={icon} />
            {showLabels && label}
          </a>
        </li>
      ))}
    </ul>
  )
}
