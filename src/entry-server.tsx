import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import Inside from './Inside'
import Legal from './components/Legal'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_E164,
  PAGES,
  SITE_URL,
  event,
  faq,
  legal,
  meta,
} from './config'

export type PageId = 'home' | 'inside' | 'privacy' | 'terms'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const jsonLd = (data: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

export function renderApp(): string {
  return renderToString(<App />)
}
export function renderInside(): string {
  return renderToStaticMarkup(<Inside />)
}
export function renderLegal(page: 'privacy' | 'terms'): string {
  return renderToStaticMarkup(<Legal page={page} />)
}

function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  }
}

export function headTags(page: PageId): string {
  const isLegal = page === 'privacy' || page === 'terms'
  const title = isLegal ? `${legal[page].title} | ${event.shortName}` : meta[page].title
  const description = isLegal ? meta.home.description : meta[page].description
  const path = page === 'home' ? PAGES.home : page === 'inside' ? PAGES.inside : `/${page}`
  const url = SITE_URL ? `${SITE_URL}${path === '/' ? '/' : path}` : ''
  const image = SITE_URL ? `${SITE_URL}/images/og-image.png` : ''

  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="theme-color" content="${esc(meta.themeColor)}" />`,
    `<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png" />`,
    `<link rel="icon" type="image/png" sizes="512x512" href="/icon-512.png" />`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
  ]
  if (isLegal) {
    tags.push(`<meta name="robots" content="noindex" />`)
    return tags.join('\n    ')
  }
  tags.push(`<meta name="robots" content="index, follow, max-image-preview:large" />`)
  if (url) tags.push(`<link rel="canonical" href="${esc(url)}" />`)
  tags.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Demaph FX" />`,
    `<meta property="og:locale" content="en" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
  )
  if (url) tags.push(`<meta property="og:url" content="${esc(url)}" />`)
  if (image) {
    tags.push(
      `<meta property="og:image" content="${esc(image)}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="Demaph FX trading community" />`,
      `<meta name="twitter:image" content="${esc(image)}" />`,
    )
  }

  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Demaph FX',
    description: meta.home.description,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE_E164,
    areaServed: 'Africa',
  }
  if (SITE_URL) {
    org.url = SITE_URL
    org.logo = `${SITE_URL}/images/logo-dark.png`
  }
  tags.push(jsonLd(org))
  if (page === 'home' && SITE_URL) {
    tags.push(jsonLd({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Demaph FX', url: SITE_URL, inLanguage: 'en' }))
  }
  tags.push(jsonLd(faqSchema(page === 'home' ? faq.filter((f) => f.home) : faq)))
  return tags.join('\n    ')
}

export function sitemapXml(date: string): string | null {
  if (!SITE_URL) return null
  const urls = [PAGES.home, PAGES.inside]
    .map((p) => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${date}</lastmod></url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

export function robotsTxt(): string {
  return `User-agent: *\nAllow: /\n${SITE_URL ? `\nSitemap: ${SITE_URL}/sitemap.xml\n` : ''}`
}
