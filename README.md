# Pasturelands website

Next.js 16 (App Router, TypeScript, Server Components) + Tailwind CSS v4 + Supabase + Resend.
The brief is in `PASTURELANDS_WEBSITE_HANDOVER.md`.

## Status

| Page | State |
| --- | --- |
| `/` Home | Redesigned (architectural artwork, editorial layout) |
| `/sell` Seller form | Built, end to end: Supabase + Resend email |
| `/sell/abuja`, `/sell/lagos`, `/sell/from-abroad`, `/sell/inherited-home` | Built. Seller guides; all the words are in `src/lib/sell-guides.ts`. Legal points need the founders' lawyer to review |
| `/homes`, `/homes/[slug]` | Built. Designed empty state with waitlist sign-up; cards and detail pages read published listings |
| `/about` | Built. Founder bios are in; photos still to come |
| `/investors` | Built. Contact only; emails `INVESTOR_EMAIL_TO` |
| `/privacy` | Built for the NDPA 2023 |

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
npm run lint && npm run build
```

## Environment variables

See `.env.example` for the full list with notes. The minimum for `/sell` to work:

| Variable | Where it comes from |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase > Project settings > API. The Vercel Supabase integration sets these automatically. `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` is also accepted. |
| `RESEND_API_KEY` | resend.com > API keys |
| `EMAIL_FROM` | An address on a domain verified in Resend |
| `LEADS_EMAIL_TO` | Team inbox(es), comma-separated |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Company WhatsApp number, digits only (`2348012345678`) |

If Resend isn't configured, leads are still saved; the email is skipped and a warning is logged.

## Supabase

The schema lives in `supabase/migrations/`. It has already been applied to the `pasturelands`
project, except `20261225000001_lead_heard_from.sql`, which must be applied before the form question that uses it
goes live. To set up a fresh project, run the migrations in order in the SQL editor or with
`supabase db push`.

What it creates:

- `leads`, `listings`, `enquiries` (as in the brief), plus `rate_limits`.
- Lead references `PL-2026-0001`, … from a sequence.
- RLS: the public may insert into `leads`/`enquiries` and read `listings` where `published = true`.
  Nothing else without the service role. `rate_limits` has no policies on purpose (no public access).
- `submit_lead(p, p_client)` and `submit_enquiry(p, p_client)`: security-definer functions the
  site calls. They rate-limit (5 leads / 8 enquiries per hour per hashed IP) and return only the
  lead reference. The Supabase security advisor flags them as "public can execute": that's intended.
- Storage: private `seller-photos` bucket (public may upload into `uploads/` only; no reading or
  listing), public `listing-photos` bucket.

Viewing leads: Supabase dashboard > Table editor > `leads`. Seller photos are under
Storage > `seller-photos` > `uploads/<draft id>/`.

## How `/sell` works

- Six steps, one topic each. Answers autosave to `localStorage` on every change, so a reload or dropped
  connection loses nothing. The draft is cleared after a successful send.
- Validation: one Zod schema (`src/lib/lead.ts`) runs in the browser per step and again in the
  Server Action (`src/app/sell/actions.ts`).
- Phones: accepts `0803…`, `234…`, `+234…`, and `+`/`00` international numbers. Stored as E.164.
- Photos: shrunk in the browser (max 1600px JPEG) and uploaded directly to the private bucket.
- Spam: hidden honeypot field, a minimum fill time, and the database rate limit. No CAPTCHA.
- On success: the lead is stored, the team gets an email, and the seller sees their reference, what
  happens next and when, plus a WhatsApp button pre-filled with the reference.

## Publishing a home

For v1 the team publishes listings in the Supabase dashboard:

1. Upload photos to Storage > `listing-photos` (e.g. `gwarinpa-duplex/1.jpg`). Landscape, at least 1600px wide.
2. Add a row to `listings`: `slug` (URL, lowercase-with-dashes), `status` (`for_sale`, `for_rent`,
   `under_offer`, `sold`, `let`), `title`, `state` (`abuja`/`lagos`), `area`, `property_type` (same values as
   the seller form, e.g. `duplex`), beds/baths, `price_ngn` or `rent_ngn_per_year`, `renovation_summary`,
   `description`, and `photos` as a list of storage paths (e.g. `{gwarinpa-duplex/1.jpg,gwarinpa-duplex/2.jpg}`).
3. Set `title_verified = true` only once the lawyer has signed off. The "Title verified" badge shows only then.
4. Set `published = true`. The home appears within five minutes.

Buyer questions, waitlist sign-ups and investor messages land in the `enquiries` table (`kind` column) and are
emailed to `LEADS_EMAIL_TO` (investors: `INVESTOR_EMAIL_TO`).

## Deploy (Vercel)

1. Import the GitHub repo into Vercel (framework preset: Next.js).
2. Add the environment variables above for Production and Preview.
3. Deploy. Every push to a branch gets a preview URL.

## Design notes

- Colours: the deck palette only (Tailwind's default palette is switched off in `globals.css`).
  Text/background pairs are checked for WCAG AA.
- Photos are freely licensed (CC BY-SA 4.0) and live in `public/images/photos/`, with their credits in `src/lib/site-photos.ts` and on `/photo-credits`. They show places, not Pasturelands homes: never caption one as a home we bought or sold. The share card uses `assets/og-photo.jpg`.
- DM Sans and DM Serif Display are self-hosted from `assets/fonts/`; builds do not fetch Google Fonts.
- The selected design direction uses a forest green hero beside a photo, serif typography, fine rules and terracotta buyer sections.
- Content remains visible without scroll effects. Form transitions respect `prefers-reduced-motion`.

## Placeholders the founders must supply

Founder photos · first listing photos.
If the WhatsApp number is ever blank, the site hides WhatsApp and points people to phone and email instead.
Also confirm the FAQ answers and step wording in `src/components/home/` describe how you actually work.

## Logo

The symbol is drawn in `src/components/LogoMark.tsx` and used in the header, footer and Open Graph cards. The browser tab and phone icons are `src/app/icon.svg` and `src/app/apple-icon.png`. Files for use off the site (SVG and PNG) are in `assets/brand/`.
