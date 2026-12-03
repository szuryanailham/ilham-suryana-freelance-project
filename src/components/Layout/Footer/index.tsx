import { name } from '@/components/portfolio/content'
import SocialLinks from '@/components/portfolio/SocialLinks'

export default function Footer() {
  return (
    <footer className="footer-theme bg-darkmode text-white">
      <div className="page-width flex flex-wrap items-center justify-between gap-5 border-t border-dark-border py-6">
        <p className="text-sm text-white/75">© {new Date().getFullYear()} {name}</p>
        <SocialLinks />
      </div>
    </footer>
  )
}
