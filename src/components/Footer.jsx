import { site } from '../data/portfolio'
import SocialLinks from './SocialLinks'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 py-8 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-zinc-500 sm:flex-row sm:px-6 lg:px-8 dark:text-zinc-400">
        <p>
          &copy; {YEAR} <span className="font-semibold text-zinc-800 dark:text-zinc-200">{site.name}</span>.
          All rights reserved.
        </p>

        <div className="flex items-center gap-3">
          <SocialLinks itemClassName="h-8 w-8" iconClassName="h-3.5 w-3.5" />
          <p className="font-mono text-xs">Dibangun dengan React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
