import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi'
import { navLinks, profile } from '../data/portfolioData'

const socialLinks = [
  { icon: FiGithub, href: profile.socials.github, label: 'GitHub' },
  { icon: FiLinkedin, href: profile.socials.linkedin, label: 'LinkedIn' },
  { icon: FiTwitter, href: profile.socials.twitter, label: 'Twitter' },
  { icon: FiMail, href: profile.socials.email, label: 'Email' },
].filter((s) => s.href)

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="section !py-12">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="text-center sm:text-left">
            <a href="#home" className="font-display text-xl font-bold text-white">
              NK<span className="text-accent">.</span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-secondary">
              Full Stack MERN Developer building fast, scalable products with clean architecture
              and sharp UI.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 sm:items-start">
            <p className="text-xs uppercase tracking-wider text-secondary">Navigate</p>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 sm:justify-start">
              {navLinks.slice(0, 5).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="cursor-hover text-sm text-secondary hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 sm:items-start">
            <p className="text-xs uppercase tracking-wider text-secondary">Connect</p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="cursor-hover flex h-10 w-10 items-center justify-center rounded-full glass hover:text-accent hover:border-accent/40 transition-colors"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-secondary sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Designed &amp; built with React, Tailwind CSS and Framer Motion.</p>
        </div>
      </div>
    </footer>
  )
}
