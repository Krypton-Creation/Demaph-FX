# Demaph FX community website

Two pages, built for search: Home (`/`) with the join form, and What's inside (`/inside-the-community`) with the full FAQ.
Both are prerendered to static HTML at build time. `/privacy` and `/terms` are static and set to noindex.

## Where things live
- `src/config.ts`: all copy, FAQ, benefits, form labels, contact details and legal text.
- `src/App.tsx`: home page. `src/Inside.tsx`: page 2.
- `src/components/RegistrationForm.tsx`: the join form (single screen). Posts to the n8n webhook.
- `src/entry-server.tsx`: page titles, descriptions, canonical links, share previews, structured data (Organization, WebSite, FAQPage), sitemap and robots.

## Build variables (Railway service variables, or `.env.local` locally)
- `VITE_N8N_WEBHOOK_URL` (required): the n8n production webhook URL.
- `VITE_WHATSAPP_GROUP_URL` (required): the WhatsApp group invite link people are sent to.
- `VITE_SITE_URL` (strongly recommended): the public address, for example `https://demaphfx.com`. Without it the canonical links, share previews and the sitemap are skipped.
- `VITE_META_PIXEL_ID` (optional): digits only.

## Adding your images
Put each file in `public/images/`, then set its `src` in `src/config.ts` (for example `'/images/community-1.jpg'`).
The slots are the gallery on the home page and one image per benefit on page 2. Until a `src` is set, a labelled placeholder shows.
Set `showImagePlaceholders` to `false` to hide empty slots. Use JPG or WebP, about 1200 px wide.

## n8n
The webhook receives `source`, `submission_id`, `submitted_at`, `full_name`, `email`, `phone`, `consent`,
`answers.trader_level` (`beginner`, `mid_level`, `pro`, `community_leader_ib`), `answers_text`, `tracking`, `fbp`, `fbc`.
It must answer with `{ "qualified": true }` using a Respond to Webhook node. Anything else shows the retry message.

## Run it
`npm install`, then `npm run dev`. For the real result including page 2, run `npm run build` then `npm start`.
