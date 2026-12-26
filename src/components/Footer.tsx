import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_E164, PAGES, footer, nav } from '../config'

export default function Footer() {
  const link = 'underline underline-offset-2 hover:text-white'
  return (
    <footer className="bg-ink text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm leading-relaxed md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <img src="/images/logo-light.png" alt="Demaph FX" width="140" height="43" loading="lazy" className="h-11 w-auto" />
          <p className="mt-3 font-semibold text-white">{footer.about}</p>
          <p className="mt-3 max-w-3xl">{footer.risk}</p>
        </div>
        <div className="space-y-4">
          <div>
            <p className="font-semibold text-white">{footer.contact}</p>
            <p className="mt-1">
              <a className={link} href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              <a className={link} href={`tel:${CONTACT_PHONE_E164}`}>
                {CONTACT_PHONE_DISPLAY}
              </a>
            </p>
          </div>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <a className={link} href={PAGES.home}>
              {nav.home}
            </a>
            <a className={link} href={PAGES.inside}>
              {nav.inside}
            </a>
            <a className={link} href="/privacy">
              {footer.privacy}
            </a>
            <a className={link} href="/terms">
              {footer.terms}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
