import {
  CONTACT_EMAIL,
  PAGES,
  benefits,
  benefitsSection,
  faq,
  faqSection,
  finalCta,
  gallery,
  hero,
  how,
  partners,
  tiers,
  who,
} from './config'
import FaqList from './components/FaqList'
import Footer from './components/Footer'
import Header from './components/Header'
import ImageSlot from './components/ImageSlot'
import RegistrationForm from './components/RegistrationForm'

const h2 = 'font-display text-3xl font-extrabold tracking-tight sm:text-4xl'
const btnPrimary =
  'inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 text-base font-bold text-white hover:bg-accent-dark focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30'
const btnOutline =
  'inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-ink px-6 text-base font-bold text-ink hover:bg-ink hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-ink/20'

export default function App() {
  return (
    <>
      <Header current="home" />
      <main>
        <section className="bg-white" aria-labelledby="hero-heading">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-8 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-start lg:gap-12 lg:pt-14 lg:pb-16">
            <div>
              <p className="text-sm font-bold tracking-wide text-accent uppercase">{hero.eyebrow}</p>
              <h1
                id="hero-heading"
                className="font-display mt-3 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
              >
                {hero.h1Start} <span className="text-accent">{hero.h1Accent}</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">{hero.intro}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href="#join" className={btnPrimary}>
                  {hero.primary}
                </a>
                <a href={PAGES.inside} className={btnOutline}>
                  {hero.secondary}
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {hero.trust.map((t) => (
                  <li key={t} className="rounded-full bg-tint px-3 py-1 text-sm font-semibold text-accent-dark">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <RegistrationForm />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16" aria-labelledby="benefits-heading">
          <h2 id="benefits-heading" className={h2}>
            {benefitsSection.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-slate-700">{benefitsSection.intro}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <article key={b.id} className="flex flex-col rounded-2xl border border-accent/15 bg-white p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-xl font-bold">{b.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-slate-700">{b.short}</p>
                <a
                  href={`${PAGES.inside}#${b.id}`}
                  className="mt-4 text-sm font-bold text-accent underline underline-offset-2 hover:text-accent-dark"
                >
                  Learn more about {b.title.toLowerCase()}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-white" aria-labelledby="gallery-heading">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
            <h2 id="gallery-heading" className={h2}>
              {gallery.heading}
            </h2>
            <p className="mt-3 text-lg text-slate-700">{gallery.intro}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {gallery.items.map((g) => (
                <ImageSlot key={g.file} src={g.src} alt={g.alt} file={g.file} />
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16" aria-labelledby="who-heading">
          <h2 id="who-heading" className={h2}>
            {who.heading}
          </h2>
          <p className="mt-3 text-lg text-slate-700">{who.intro}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {who.items.map((w) => (
              <div key={w.title} className="rounded-2xl border-l-4 border-accent bg-white p-5">
                <h3 className="text-lg font-bold">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-700">{w.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-tint" aria-labelledby="how-heading">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
            <h2 id="how-heading" className={h2}>
              {how.heading}
            </h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {how.steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl bg-white p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-700">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-accent text-white" aria-labelledby="tiers-heading">
          <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:py-14">
            <h2 id="tiers-heading" className={h2}>
              {tiers.heading}
            </h2>
            <p className="mt-3 text-lg leading-relaxed">{tiers.body}</p>
            <a
              href="#join"
              className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-white px-6 font-bold text-accent-dark hover:bg-tint focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
            >
              {finalCta.cta}
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16" aria-labelledby="partners-heading">
          <div className="rounded-2xl border border-accent/15 bg-white p-6 sm:p-8 md:flex md:items-center md:justify-between md:gap-8">
            <div>
              <h2 id="partners-heading" className="font-display text-2xl font-extrabold sm:text-3xl">
                {partners.heading}
              </h2>
              <p className="mt-2 max-w-2xl text-lg text-slate-700">{partners.body}</p>
            </div>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(partners.mailSubject)}`}
              className={`${btnOutline} mt-5 shrink-0 md:mt-0`}
            >
              {partners.cta}
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 pb-12 sm:pb-16" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className={h2}>
            {faqSection.homeHeading}
          </h2>
          <div className="mt-6">
            <FaqList items={faq.filter((f) => f.home)} />
          </div>
          <a
            href={`${PAGES.inside}#faq`}
            className="mt-5 inline-block font-bold text-accent underline underline-offset-2 hover:text-accent-dark"
          >
            {faqSection.seeAll}
          </a>
        </section>

        <section className="bg-ink text-white" aria-labelledby="final-heading">
          <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:py-16">
            <h2 id="final-heading" className={h2}>
              {finalCta.heading}
            </h2>
            <p className="mt-3 text-lg text-slate-300">{finalCta.body}</p>
            <a href="#join" className={`${btnPrimary} mt-6`}>
              {finalCta.cta}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
