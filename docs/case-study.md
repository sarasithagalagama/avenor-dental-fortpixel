# AVENOR DENTAL — FortPixel Portfolio Case Study

- **Project Name**: AVENOR DENTAL — Modern Dentistry & Smile Care
- **Category**: Healthcare Website & Patient Appointment System
- **Classification**: Self-Initiated Concept Project
- **Author**: FortPixel (`https://fortpixel.com/`)

## Creative Direction
Designed as a calm, editorial alternative to generic hospital templates. The interface uses a 1440px shared container, `Manrope` typography, deep teal (`#103D48`) and ice blue (`#E5F2F5`) accents, and localized dark gradients over photography to maintain WCAG AA text contrast.

## Technical Features
- **Static-First Architecture**: Next.js App Router with `output: "export"` generating 34 static routes for Cloudflare Workers Static Assets.
- **Interactive Booking System**: Multi-step flow with centralized service-doctor compatibility, accessible month calendar with past-date prevention, deterministic simulated time-slot generation respecting consultation durations (30/45/60 min) and operating hours (09:00–17:00), and zero-persistence privacy.
- **Photographic Asset Manifest**: Complete specification in `docs/image-asset-manifest.md`.
