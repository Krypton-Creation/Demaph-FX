import { PAGES, benefits, faq, faqSection, finalCta, partners, CONTACT_EMAIL, tiers } from './config'
import FaqList from './components/FaqList'
import Footer from './components/Footer'
import Header from './components/Header'
import ImageSlot from './components/ImageSlot'

const h2 = 'font-display text-3xl font-extrabold tracking-tight sm:text-4xl'
const btnPrimary =
  'inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-6 text-base font-bold text-white hover:bg-accent-dark focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30'

// Page 2. Static markup, rendered at build time. It ships no JavaScript.
export default function Inside() {
  return (
    <>
      <Header current="inside" />
      <main>
        <section className="bg-white" aria-labelledby="inside-heading">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
            <p className="text-sm font-bold tracking-wide text-accent uppercase">Demaph FX Community</p>
            <h1
              id="inside-heading"
              className="font-display mt-3 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl"
            >
              What is inside the Demaph FX <span className="text-accent">trading community</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-700">
              Demaph FX gives traders across Africa live forex and synthetic signals, market updates before the crowd, an AI trading
              guide book, three AI analysis and trading bots, and real education. Here is what each one means for you.
            </p>
            <a href={`${PAGES.home}#join`} className={`${btnPrimary} mt-6`}>
              {finalCta.cta}
            </a>
          </div>
        </section>

        {benefits.map((b, i) => (
          <section
            key={b.id}
            id={b.id}
            aria-labelledby={`${b.id}-heading`}
            className={`scroll-mt-20 ${i % 2 === 0 ? '' : 'bg-white'}`}
          >
            <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-12 sm:py-16">
              <div className={i % 2 === 0 ? '' : 'md:order-2'}>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h2 id={`${b.id}-heading`} className="font-display mt-3 text-2xl font-extrabold sm:text-3xl">
                  {b.title}
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-slate-700">{b.long}</p>
              </div>
              <div className={i % 2 === 0 ? '' : 'md:order-1'}>
                <ImageSlot src={b.image.src} alt={b.image.alt} file={b.image.file} />
              </div>
            </div>
          </section>
        ))}

        <section className="bg-accent text-white" aria-labelledby="tiers-heading">
          <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:py-14">
            <h2 id="tiers-heading" className={h2}>
              {tiers.heading}
            </h2>
            <p className="mt-3 text-lg leading-relaxed">{tiers.body}</p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-12 sm:py-16" aria-labelledby="partners-heading">
          <h2 id="partners-heading" className={h2}>
            {partners.heading}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-700">{partners.body}</p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(partners.mailSubject)}`}
            className="mt-5 inline-flex min-h-12 items-center rounded-lg border-2 border-ink px-6 font-bold hover:bg-ink hover:text-white"
          >
            {partners.cta}
          </a>
        </section>

        <section id="faq" className="mx-auto max-w-4xl scroll-mt-20 px-4 pb-12 sm:pb-16" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className={h2}>
            {faqSection.heading}
          </h2>
          <div className="mt-6">
            <FaqList items={faq} />
          </div>
        </section>

        <section className="bg-ink text-white" aria-labelledby="final-heading">
          <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:py-16">
            <h2 id="final-heading" className={h2}>
              {finalCta.heading}
            </h2>
            <p className="mt-3 text-lg text-slate-300">{finalCta.body}</p>
            <a href={`${PAGES.home}#join`} className={`${btnPrimary} mt-6`}>
              {finalCta.cta}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
