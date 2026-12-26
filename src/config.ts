// All site content and copy lives in this file.
// Changing wording, FAQ answers, questions or contact details should only touch this file.

export const SOURCE_TAG = 'demaph-fx-community'

export const CONTACT_EMAIL = 'demaphfx@gmail.com'
export const CONTACT_PHONE_DISPLAY = '0815 162 8493'
export const CONTACT_PHONE_E164 = '+2348151628493'

// Set VITE_SITE_URL (for example https://demaphfx.com) in Railway. It powers the canonical links,
// the sitemap and the share previews. Without it the build still works but skips those.
export const SITE_URL = String(import.meta.env.VITE_SITE_URL ?? '').trim().replace(/\/+$/, '')
export const SITE_DOMAIN = SITE_URL ? new URL(SITE_URL).host : 'your-domain.com'

export const PAGES = { home: '/', inside: '/inside-the-community' } as const

// Image placeholders show a labelled box until you add the real file.
// To add an image: put it in /public/images and set its src below, for example '/images/community-1.jpg'.
export const showImagePlaceholders = true

export const event = {
  name: 'Demaph FX Community',
  shortName: 'Demaph FX',
  dateIso: '',
  venue: 'Online community',
}

export const meta = {
  themeColor: '#A23B95',
  home: {
    title: 'Demaph FX | Forex & Synthetics Trading Community Africa',
    description:
      'Join Demaph FX, the forex and synthetics trading community for Africa. Live signals, AI trading bots, an AI guide book and real education. Free to join.',
  },
  inside: {
    title: "What's Inside Demaph FX | Signals, AI Bots & Education",
    description:
      'See what members get inside the Demaph FX trading community: live forex and synthetic signals, AI trading bots on Telegram, an AI guide book, market updates and education.',
  },
}

export const nav = {
  home: 'Home',
  inside: "What's inside",
  cta: 'Join Demaph FX Community',
}

export const hero = {
  eyebrow: 'Trading community for Africa',
  h1Start: 'Join Demaph FX, the forex and synthetics',
  h1Accent: 'trading community',
  intro:
    'Live forex and synthetic signals, market updates before the crowd, an AI trading guide book, three AI analysis and trading bots, and real education. Free to join, for traders in Nigeria, Ghana, Kenya, South Africa and across Africa.',
  primary: 'Join Demaph FX Community',
  secondary: "See what's inside",
  trust: ['Free to join', 'All levels welcome', 'AI bots on Telegram', 'Works with MT4 and MT5'],
}

export type Benefit = { id: string; title: string; short: string; long: string; image: { src: string; alt: string; file: string } }

export const benefitsSection = {
  heading: 'Everything you get inside the community',
  intro: 'Six things that help you trade with more knowledge and less guesswork.',
}

export const benefits: Benefit[] = [
  {
    id: 'forex-signals',
    title: 'Live forex signals',
    short: 'Forex trade ideas shared live inside the community as the market moves.',
    long: 'Live forex signals are shared inside the community as the market moves, so you are never waiting on yesterday’s news. Signals are trade ideas, not guarantees, and every trade carries risk. You always decide your own position size and risk.',
    image: { src: '/images/forex-signals.jpg', alt: 'Demaph FX members following live forex signals', file: 'forex-signals.jpg' },
  },
  {
    id: 'synthetic-signals',
    title: 'Synthetic signals',
    short: 'Signals for synthetic indices, for traders who focus on synthetics.',
    long: 'If you trade synthetic indices, you get signals built for them too. The community covers forex and synthetics side by side, so you can learn both and focus on the market that suits you.',
    image: { src: '/images/synthetic-signals.jpg', alt: 'Synthetic indices signal shared in the Demaph FX community', file: 'synthetic-signals.jpg' },
  },
  {
    id: 'market-updates',
    title: 'Market updates and events, before the crowd',
    short: 'First-class updates on financial news and events, shared with members first.',
    long: 'Members get first-class information on financial updates and events before it reaches the wider crowd. That includes market news and community events, so you can plan ahead instead of reacting late.',
    image: { src: '/images/market-updates.jpg', alt: 'Demaph FX community event', file: 'market-updates.jpg' },
  },
  {
    id: 'ai-guide-book',
    title: 'An AI trading guide book',
    short: 'A tested guide to bringing AI into your analysis and trading.',
    long: 'The AI trading guide book is the first thing new members get. It is a tested guide to using AI in your analysis and your trading. After the guide book, the next step is opening a trading account with the broker Demaph FX is affiliated with, which is revealed to members inside the community.',
    image: { src: '/images/ai-guide-book.png', alt: 'The Demaph FX AI trading guide book', file: 'ai-guide-book.jpg' },
  },
  {
    id: 'ai-bots',
    title: 'Three AI analysis and trading bots',
    short: 'Three tested AI bots that run on Telegram and connect to MT4 and MT5.',
    long: 'Access three tested AI analysis and trading bots. The bots run on Telegram and can be connected to both MetaTrader 4 (MT4) and MetaTrader 5 (MT5). Bots are tools, not guarantees: you stay responsible for your trades and your risk.',
    image: { src: '/images/ai-bots.jpg', alt: 'Demaph FX AI trading bot on Telegram', file: 'ai-bots.jpg' },
  },
  {
    id: 'education',
    title: 'Real trading education',
    short: 'Forex, synthetics and risk management, taught properly.',
    long: 'Real education on forex, synthetics and risk management, covering what you need to trade smart. It is built for every level: complete beginners, mid-level traders and pros sharpening their edge.',
    image: { src: '/images/education.jpg', alt: 'Demaph FX trading education session', file: 'education.jpg' },
  },
]

export const gallery = {
  heading: 'Inside the Demaph FX community',
  intro: 'Real moments from the community.',
  items: [
    { src: '/images/community-1.jpg', alt: 'Demaph FX community members together', file: 'community-1.jpg' },
    { src: '/images/community-2.JPG', alt: 'Demaph FX live trading session', file: 'community-2.jpg' },
    { src: '/images/community-3.png', alt: 'Demaph FX community event', file: 'community-3.jpg' },
  ],
}

export const who = {
  heading: 'Who the community is for',
  intro: 'Every level is welcome. You do not need experience to join.',
  items: [
    { title: 'Beginners', body: 'Start with the AI trading guide book and real education on forex, synthetics and risk.' },
    { title: 'Mid-level traders', body: 'Add signals, market updates and AI tools to the strategy you already trade.' },
    { title: 'Pro traders', body: 'Use the bots, early updates and the community to sharpen your edge.' },
    { title: 'Community leaders and IBs', body: 'Run a trading community or you are an IB? Partner with Demaph FX.' },
  ],
}

export const how = {
  heading: 'How joining works',
  steps: [
    { title: 'Join for free', body: 'Fill in the short form. You are taken to the Demaph FX WhatsApp group straight away.' },
    { title: 'Start with the AI guide book', body: 'Read the AI trading guide book, then open a trading account with the broker Demaph FX is affiliated with. It is revealed once you are in.' },
    { title: 'Use everything inside', body: 'Get signals, market updates, the AI bots and education. Paid tiers unlock more benefits and pro access.' },
  ],
}

export const tiers = {
  heading: 'Free to join, with paid tiers for more',
  body: 'Joining the Demaph FX community is free. There are also paid tiers that unlock more benefits and pro access. The details are shared inside the community once you have joined.',
}

export const partners = {
  heading: 'Run a trading community? Partner with Demaph FX',
  body: 'Community facilitators, trading community leaders and IBs are welcome to partner with Demaph FX. Send a message and we will talk.',
  cta: 'Email to partner',
  mailSubject: 'Partnership with Demaph FX',
}

export const finalCta = {
  heading: 'Ready to trade with a community behind you?',
  body: 'Join Demaph FX for free and start with the AI trading guide book.',
  cta: 'Join Demaph FX Community',
}

export type FaqItem = { q: string; a: string; home?: boolean }

export const faqSection = {
  heading: 'Frequently asked questions',
  homeHeading: 'Quick answers',
  seeAll: 'See all questions',
}

export const faq: FaqItem[] = [
  {
    q: 'What is Demaph FX?',
    a: 'Demaph FX is a trading community for traders across Africa. Members get live forex and synthetic signals, market updates and events before the crowd, an AI trading guide book, three AI analysis and trading bots, and education on forex, synthetics and risk management.',
    home: true,
  },
  {
    q: 'Is it free to join the Demaph FX community?',
    a: 'Yes, joining is free. There are also paid tiers that unlock more benefits and pro access. The details are shared inside the community.',
    home: true,
  },
  {
    q: 'Who can join Demaph FX?',
    a: 'All levels of traders can join: beginners, mid-level traders and pro traders. Community facilitators, trading community leaders and IBs who want to partner with Demaph FX are welcome too.',
    home: true,
  },
  {
    q: 'Do I need trading experience to join?',
    a: 'No. The community includes education on forex, synthetics and risk management, and every new member starts with the AI trading guide book.',
  },
  {
    q: 'What signals do members get?',
    a: 'Members get live forex signals and synthetic signals inside the community. Signals are trade ideas, not guarantees, and trading always carries risk.',
  },
  {
    q: 'How do the AI trading bots work?',
    a: 'There are three AI analysis and trading bots. They run on Telegram and can be connected to both MetaTrader 4 (MT4) and MetaTrader 5 (MT5).',
    home: true,
  },
  {
    q: 'Which broker do I need to use?',
    a: 'Demaph FX is affiliated with a broker, and its name is revealed to members once they have joined the community. After the AI trading guide book, the next step is opening a trading account with that broker.',
  },
  {
    q: 'What do I get first after joining?',
    a: 'The AI trading guide book. After you have read it, the next step is opening a trading account with the broker Demaph FX is affiliated with.',
  },
  {
    q: 'How do I join?',
    a: 'Fill in the short form on the home page with your name, email and WhatsApp number. You are then taken to the Demaph FX WhatsApp group.',
  },
  {
    q: 'Can I partner with Demaph FX as a community leader or IB?',
    a: `Yes. Community facilitators, trading community leaders and IBs are welcome to partner with Demaph FX. Email ${CONTACT_EMAIL} or call ${CONTACT_PHONE_DISPLAY}.`,
  },
  {
    q: 'Which countries can join?',
    a: 'The community is built for traders across Africa, including Nigeria, Ghana, Kenya and South Africa. You can join from anywhere you can use WhatsApp and Telegram.',
  },
  {
    q: 'Is trading risky?',
    a: 'Yes. Trading forex, synthetic indices and other leveraged products carries a high level of risk, and you can lose money. Nothing in the community is a guarantee of profit or financial advice. Only trade with money you can afford to lose.',
  },
]

export const form = {
  heading: 'Join Demaph FX Community',
  sub: 'Free to join. You will be taken to the WhatsApp group.',
  fullName: { label: 'Full Name', placeholder: 'Your name' },
  email: { label: 'Email Address', placeholder: 'you@example.com' },
  phone: { label: 'WhatsApp Number', placeholder: '0803 000 0000 or +233 24 000 0000', hint: 'Include your country code if the number is not Nigerian, for example +233 24 000 0000' },
  consent: 'I agree that Demaph FX can contact me about the community by email, phone or WhatsApp. I have read the',
  consentPrivacy: 'Privacy Policy',
  consentAnd: 'and the',
  consentTerms: 'Terms of Use',
  submit: 'Join Demaph FX Community',
  submitting: 'Adding you to the community...',
  errors: {
    fullName: 'Enter your name',
    email: 'Enter a valid email address',
    phone: 'Enter a valid WhatsApp number, with your country code if it is not Nigerian',
    consent: 'Tick this box to continue',
    choice: 'Choose one option',
  },
  retry: 'We could not complete your sign-up just now. Check your connection and tap the button again. Your answers are still here.',
  qualified: {
    heading: 'You are in',
    body: 'Taking you to the Demaph FX WhatsApp group.',
    link: 'Open WhatsApp group',
  },
  notQualified: 'Thank you for your interest in Demaph FX. We will be in touch.',
}

export type Question = {
  key: string
  label: string
  multi: boolean
  type?: 'text'
  placeholder?: string
  optional?: boolean
  note?: string
  options: { value: string; label: string }[]
}

export const questions: Question[] = [
  {
    key: 'trader_level',
    label: 'Which best describes you?',
    multi: false,
    options: [
      { value: 'beginner', label: 'Beginner' },
      { value: 'mid_level', label: 'Mid-level trader' },
      { value: 'pro', label: 'Pro trader' },
      { value: 'community_leader_ib', label: 'Community leader or IB' },
    ],
  },
]

export const EXCLUSIVE_OPTION = 'none'

export const footer = {
  about: 'Demaph FX is a forex and synthetics trading community for Africa.',
  risk: 'Trading forex, synthetic indices and other leveraged products carries a high level of risk and may not be suitable for everyone. You can lose money. Signals, bots and education are not financial advice or a guarantee of profit. Past results do not guarantee future performance.',
  privacy: 'Privacy Policy',
  terms: 'Terms of Use',
  contact: 'Contact',
}

export type LegalSection = { heading?: string; body: string; email?: string }

export const legal: {
  backLink: string
  effectiveLabel: string
  privacy: { title: string; effectiveDate: string; sections: LegalSection[] }
  terms: { title: string; effectiveDate: string; sections: LegalSection[] }
} = {
  backLink: 'Back to Demaph FX',
  effectiveLabel: 'Effective date:',
  privacy: {
    title: 'Privacy Policy',
    effectiveDate: '25 December 2026',
    sections: [
      {
        heading: 'Who we are',
        body: `This website, ${SITE_DOMAIN}, is run by Demaph FX, a trading community for Africa. Contact for data matters:`,
        email: CONTACT_EMAIL,
      },
      { heading: 'What we collect', body: 'Your name, email address, WhatsApp number and your answer to the sign-up question.' },
      {
        heading: 'Why we collect it',
        body: 'To add you to the Demaph FX community, send updates and reminders by WhatsApp, email or phone, and understand who joins. Lawful basis: your consent, given when you sign up.',
      },
      {
        heading: 'What we never do',
        body: 'We do not sell your data. We share it only with the service providers that run this site and the community (hosting, data storage, messaging).',
      },
      { heading: 'Retention', body: 'We keep your details while you are a member and delete them on request.' },
      { heading: 'Your rights', body: 'Access your data, correct it, withdraw consent or request deletion at any time by contacting', email: CONTACT_EMAIL },
      { heading: 'Cookies and tracking', body: 'This site uses Meta Pixel to measure advertising performance. It does not identify you personally on this site.' },
    ],
  },
  terms: {
    title: 'Terms of Use',
    effectiveDate: '25 December 2026',
    sections: [
      { body: 'Information you give when you sign up must be truthful.' },
      { body: 'Joining the Demaph FX community is free. Paid tiers are described inside the community.' },
      {
        body: 'Nothing on this site or in the community is financial advice or a guarantee of profit. Trading involves a high level of risk, and every decision you make is your own responsibility.',
      },
      { body: 'Demaph FX is affiliated with a broker. Members choose for themselves whether to open an account with it.' },
    ],
  },
}
