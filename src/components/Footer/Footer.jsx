import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiArrowUpRight } from 'react-icons/fi'
import { profile } from '../../data/siteData'
import './Footer.css'

const SOCIAL_ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
  instagram: FiInstagram,
}

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div>
            <a href="#home" className="footer__logo">
              Sreelakshmi<span className="gradient-text">.</span>
            </a>
            <p className="footer__tag">Building intelligent technologies, one project at a time.</p>
          </div>

          <nav className="footer__links" aria-label="Footer">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>

          <div className="footer__socials">
            {Object.entries(profile.socials).map(([key, url]) => {
              const Icon = SOCIAL_ICONS[key]
              if (!Icon) return null
              return (
                <a key={key} href={url} target="_blank" rel="noreferrer" aria-label={key}>
                  <Icon />
                </a>
              )
            })}
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {profile.name}. All rights reserved.</span>
          <a href="#home" className="footer__back">
            Back to top <FiArrowUpRight />
          </a>
        </div>
      </div>
    </footer>
  )
}
