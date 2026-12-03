# AVENOR DENTAL — Modern Dentistry & Smile Care

**Exceptional care. Confident smiles.**  
A self-initiated healthcare website concept and interactive patient appointment booking system designed & developed by [FortPixel](https://fortpixel.com/).

- **Production Destination**: `https://avenor.fortpixel.com/`
- **Classification**: Self-Initiated Portfolio Concept

---

## Design Philosophy & Colour Palette

AVENOR DENTAL pairs clean editorial typography (`Manrope`) with deep teal and soft ice-blue surfaces to create a calm, reassuring healthcare experience.

| Token | Hex | Usage |
|---|---|---|
| Deep Teal | `#103D48` | Primary buttons, footer, hero & summary cards |
| Ocean Teal | `#167C8C` | Editorial labels, hover states, accents |
| Sky Blue | `#649FC8` | Secondary highlights |
| Ice Blue | `#E5F2F5` | Care principles strip, CTA panels, badges |
| Soft Neutral | `#F6F8F9` | Card surfaces & section contrast |
| Primary Ink | `#17252B` | Headings & primary body copy |
| Secondary Text | `#52636B` | Supporting copy |

---

## Technology Stack

- **Framework**: Next.js 16.5 (App Router, Static Export `output: "export"`)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Motion (`motion/react`)
- **State Management**: Zustand (in-memory only; no personal data persisted)
- **Forms & Validation**: React Hook Form + Zod
- **Icons**: Lucide React
- **Hosting**: Cloudflare Workers Static Assets (`./out`)

---

## Website Routes

- `/` — Editorial Homepage (Hero, Services, Clinic Intro, Care Principles, Doctors, Booking Preview, Patient Experience, Journal, Final CTA)
- `/about` — Brand & Design Philosophy
- `/services` — Searchable & Filterable Dental Service Catalogue (8 services)
- `/services/[slug]` — Individual Service Detail Pages
- `/doctors` — Illustrative Practitioner Directory (4 profiles)
- `/doctors/[slug]` — Individual Doctor Profiles
- `/clinic` — Architectural Clinic Spaces
- `/patient-care` — Patient Preparation & Oral Hygiene Guidance
- `/appointments` — 6-Step Interactive Appointment Booking System
- `/appointment-confirmation` — Appointment Preview Summary
- `/journal` & `/journal/[slug]` — 4 Original Oral Care Articles
- `/contact` — Demonstration Enquiry Form
- `/faq`, `/privacy`, `/terms`, and Custom `404`

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Cloudflare Static Export

```bash
npm run build
```

This generates the static site in `./out`, configured via `wrangler.jsonc` for Cloudflare Workers Static Assets.

---

## Concept Disclosure

AVENOR DENTAL is a fictional healthcare brand concept created by FortPixel for portfolio demonstration. It does not provide clinical services, and no real appointments are reserved.
