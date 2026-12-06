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
            className={`grid place-items-center rounded-xl border border-zinc-200 text-zinc-500 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500 hover:bg-indigo-600 hover:text-white dark:border-zinc-800 dark:text-zinc-400 ${itemClassName}`}
          >
            <Icon className={iconClassName} aria-hidden="true" />
          </a>
        )
      })}
    </div>
  )
}
