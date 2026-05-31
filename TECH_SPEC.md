# TOUT EN UN - Technical Specification

## Status

This document defines the recommended implementation plan. No application code is implemented at this stage.

## Technical Goals

- Deliver a fast public landing page.
- Deliver a clear mobile-friendly waiting-list form.
- Keep the current implementation limited to two public routes.
- Keep lead storage replaceable until the approved production destination is selected.
- Leave room for optional Supabase lead storage later.
- Avoid scaffolding future platform features before they are requested.

## Recommended Stack

| Concern | Recommendation |
| --- | --- |
| Framework | Next.js with App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Form handling | React Hook Form |
| Validation | Zod |
| Lead storage | Optional Supabase integration later |
| Deployment | Vercel |
| Icons | A small accessible icon library only if needed |

Use the latest stable compatible versions when implementation begins.

## Planned Folder Structure

The following is a future implementation outline, not a request to create files yet:

```text
src/
  app/
    page.tsx
    waitlist/
      page.tsx
    layout.tsx
    globals.css
  components/
    layout/
      navbar.tsx
      footer.tsx
    landing/
      hero-section.tsx
      problem-section.tsx
      solution-section.tsx
      program-section.tsx
      pricing-section.tsx
      how-it-works-section.tsx
      parent-trust-section.tsx
      faq-section.tsx
      final-cta-section.tsx
    waitlist/
      waitlist-form.tsx
      waitlist-success.tsx
    ui/
      button.tsx
      card.tsx
      input.tsx
      select.tsx
      textarea.tsx
  lib/
    validation/
      waitlist-schema.ts
    waitlist/
      submit-lead.ts
```

Do not create dashboard, authentication, payment, course, live-session, exercise, or protected-route folders.

## Routes

| Route | Purpose | Access |
| --- | --- | --- |
| `/` | Public landing page | Public |
| `/waitlist` | Waiting-list form | Public |

No other routes are required for the current MVP.

## Components To Create Later

### Shared Layout

- Navbar
- Footer
- Section container
- Button
- Card

### Landing Page

- Hero section
- Problem section
- Solution section
- Program section
- Pricing section
- How-it-works section
- Parent-trust section
- FAQ section
- Final CTA section

### Waiting List

- Waitlist form
- Form field controls
- Validation messages
- Submission state
- Success state
- Error state

Only create these components when implementation is explicitly requested.

## Form Handling Strategy

Recommended flow:

1. Render the waiting-list form at `/waitlist`.
2. Validate input in the browser with a shared Zod schema.
3. Submit to a server-side action or API endpoint.
4. Validate the payload again on the server.
5. Normalize phone numbers before storage.
6. Store the lead through the selected provider.
7. Return a minimal success or error result.
8. Display the approved French success or error state.

Do not store form submissions only in browser storage. Do not expose technical errors to users. Do not add account creation or payment logic to the submission flow.

## Optional Supabase Integration

Supabase is the recommended later option for production lead storage.

Suggested table:

```text
waitlist_leads
  id
  student_full_name
  student_phone
  parent_phone
  city
  school
  bac_track
  subject_choice
  preferred_plan
  current_level
  message
  source
  created_at
```

Implementation rules:

- Keep Supabase credentials in environment variables.
- Never expose a service-role key to the browser.
- Prefer server-side insertion.
- Disable public reads and updates.
- Add basic spam protection and rate limiting.
- Keep timestamps server-generated.
- Confirm privacy wording and data-retention expectations before collecting production leads.

If Supabase is not selected, keep the same form contract and connect the server-side submission layer to another approved destination.

## Deployment Notes

- Deploy the public website to Vercel.
- Configure production environment variables only when lead storage is connected.
- Verify both `/` and `/waitlist` on desktop and mobile.
- Test waitlist submission in the production-like environment before launch.
- Confirm the final destination for lead notifications or lead review.
- Add a custom domain when approved.
- Do not deploy placeholder dashboard, login, or checkout routes.

## Performance And Accessibility Notes

- Prefer server-rendered static landing-page content where practical.
- Keep client-side JavaScript limited to interactions that need it.
- Optimize images and avoid heavy media.
- Use semantic HTML.
- Provide visible focus states.
- Ensure labels, error messages, and keyboard behavior are accessible.
- Check contrast against the defined color palette.

