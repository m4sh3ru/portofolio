import { FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'
import { site } from '../data/portfolio'

const icons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
}

export default function SocialLinks({
  className = '',
  itemClassName = '',
  iconClassName = 'size-4',
  invert = false,
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {site.socials.map((social) => {
        const Icon = icons[social.icon]
        if (!Icon) return null
        return (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={social.label}
            className={`grid size-10 place-items-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
              invert
                ? 'border-on-accent/25 bg-on-accent/5 text-on-accent/75 hover:border-on-accent/60 hover:bg-on-accent hover:text-accent'
                : 'border-line bg-transparent text-muted hover:border-accent/60 hover:bg-accent hover:text-on-accent'
            } ${itemClassName}`}
          >
            <Icon className={iconClassName} aria-hidden="true" />
          </a>
        )
      })}
    </div>
  )
}
