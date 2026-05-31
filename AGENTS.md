# TOUT EN UN - Codex Instructions

## Project Purpose

TOUT EN UN is a Moroccan EdTech program for Bac students. The current objective is to launch a polished public website that explains the offer and collects qualified leads for the September launch.

The current website is a marketing and lead-collection MVP only.

## Current Scope

Build only:

- A public landing page at `/`
- A waiting list form at `/waitlist`
- Lead collection for students interested in the September launch

The target Bac tracks are:

- Bac Sciences Physiques-Chimie
- Bac SVT

The supported subjects are:

- Maths
- Physique-Chimie

The educational program is the same for both Bac tracks. The Bac track is collected only as lead and profile information. Never create separate course programs, landing-page variants, or content trees for Sciences Physiques-Chimie and SVT.

## MVP Limits

Do not build any of the following until the project scope is explicitly expanded:

- Authentication or account creation
- Student dashboard
- Parent dashboard
- Admin dashboard
- Course platform
- Payment integration or checkout
- Live sessions module
- Exercise module
- Protected routes
- Role management

Weekly lives, corrected exercises, and student follow-up can be described as program benefits on the landing page. They are not website modules in the current MVP.

Payment is not handled on the website. Later, payment will be completed by bank transfer and confirmed through WhatsApp.

Parents do not have platform access. The parent phone number is collected only for WhatsApp communication.

## Planned Tech Stack

The implementation has not started yet. When implementation is requested, use:

- Next.js with the App Router
- TypeScript
- Tailwind CSS
- React Hook Form and Zod for form handling and validation
- Optional Supabase integration for lead storage when approved
- Vercel for deployment

Use the latest stable compatible versions at implementation time. Do not add dependencies before they are needed.

## Design Rules

The visual direction is a premium SaaS and EdTech landing page adapted to Moroccan Bac students and parents.

Use the design tokens defined in `DESIGN_SYSTEM.md`:

- White: `#FFFFFF`
- Royal Blue: `#2563EB`
- Deep Navy: `#0B1F45`
- Light Gray: `#F5F7FA`
- Medium Gray: `#E5E7EB`
- Text Gray: `#475569`
- Dark Text: `#0F172A`

Keep the interface clean, trustworthy, modern, and conversion-focused. Prefer clear hierarchy, generous spacing, readable cards, restrained shadows, and one obvious primary CTA.

## Code Quality Rules

When implementation begins:

- Keep the implementation limited to the documented MVP.
- Use semantic HTML and accessible labels.
- Build mobile-first and verify responsive layouts.
- Keep visible marketing copy in French.
- Keep components small and purpose-driven.
- Reuse shared UI patterns when repetition is real.
- Validate waitlist data on both the client and server when a backend is connected.
- Never expose service-role keys or secrets in browser code.
- Do not store payment details.
- Do not invent product features or pricing.
- Do not create separate programs for Bac tracks.
- Avoid unused abstractions, dependencies, routes, and placeholder dashboard code.

## Source Of Truth

Before making product or UI decisions, consult:

- `PROJECT_SCOPE.md`
- `PRODUCT_SPEC.md`
- `LANDING_PAGE_SPEC.md`
- `WAITLIST_SPEC.md`
- `DESIGN_SYSTEM.md`
- `COPYWRITING.md`
- `TECH_SPEC.md`
- `QA_CHECKLIST.md`

If a request conflicts with these documents, clarify the intended scope before expanding the product.

## Checklist Before Finishing Any Task

- [ ] The change stays inside the current landing-page and waitlist scope.
- [ ] No authentication, dashboard, payment, live-session, or exercise-platform feature was added.
- [ ] Bac tracks remain profile fields, not separate programs.
- [ ] Pricing matches the product specification exactly.
- [ ] French copy is clear and consistent.
- [ ] The design follows the documented visual system.
- [ ] Mobile behavior and accessibility were considered.
- [ ] Waitlist fields and validation match `WAITLIST_SPEC.md`.
- [ ] Any connected lead storage keeps secrets server-side.
- [ ] Relevant QA checks were completed.

