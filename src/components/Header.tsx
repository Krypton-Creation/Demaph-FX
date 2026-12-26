import { PAGES, nav } from '../config'

// Static markup, no JavaScript. On the home page the button scrolls to the form below.
export default function Header({ current }: { current: 'home' | 'inside' }) {
  const joinHref = current === 'home' ? '#join' : `${PAGES.home}#join`
  const link = 'text-sm font-semibold text-ink hover:text-accent'
  return (
    <header className="sticky top-0 z-20 border-b border-accent/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <a href={PAGES.home} aria-label="Demaph FX home" className="shrink-0">
          <img src="/images/logo-dark.png" alt="Demaph FX" width="116" height="36" className="h-9 w-auto" />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          <a href={PAGES.home} className={link} aria-current={current === 'home' ? 'page' : undefined}>
            {nav.home}
          </a>
          <a href={PAGES.inside} className={link} aria-current={current === 'inside' ? 'page' : undefined}>
            {nav.inside}
          </a>
        </nav>
        <a
          href={joinHref}
          className="inline-flex min-h-11 items-center rounded-lg bg-accent px-4 text-sm font-bold text-white hover:bg-accent-dark focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30"
        >
          {nav.cta}
        </a>
      </div>
    </header>
  )
}
