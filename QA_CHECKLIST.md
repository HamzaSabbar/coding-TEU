# TOUT EN UN - Landing Page QA Checklist

Use this checklist before considering the landing page and waiting-list MVP finished.

## Scope

- [ ] The public landing page exists at `/`.
- [ ] The waiting-list form exists at `/waitlist`.
- [ ] No authentication was added.
- [ ] No student dashboard was added.
- [ ] No parent dashboard was added.
- [ ] No admin dashboard was added.
- [ ] No payment integration or checkout was added.
- [ ] No live-session module was added.
- [ ] No exercise module was added.
- [ ] No protected routes were added.
- [ ] The two Bac tracks do not create separate programs.

## Mobile Responsiveness

- [ ] The navbar works on small screens.
- [ ] Hero copy remains readable on mobile.
- [ ] Cards stack cleanly without overflow.
- [ ] Pricing remains understandable on narrow screens.
- [ ] Form fields are full-width and easy to tap.
- [ ] Buttons have comfortable tap targets.
- [ ] The layout is tested from approximately `320 px` wide.

## Form Validation

- [ ] All required fields are enforced.
- [ ] Optional message submission works when empty.
- [ ] Moroccan phone-number formats are accepted and validated correctly.
- [ ] Invalid enum values are rejected on the server when storage is connected.
- [ ] Values are preserved after validation errors.
- [ ] Error messages are written in French.
- [ ] Focus moves to the first invalid field after submission.
- [ ] The success state confirms WhatsApp follow-up.
- [ ] The error state supports retrying without losing entered data.
- [ ] No payment data is requested.

## French Copy Review

- [ ] All visible marketing copy is in French.
- [ ] Accents, apostrophes, and punctuation are correct.
- [ ] The headline matches the approved copy.
- [ ] Weekly lives, corrected exercises, and follow-up are described accurately.
- [ ] Parent communication through WhatsApp is explained clearly.
- [ ] The shared program for both Bac tracks is stated clearly.
- [ ] No unsupported promise or invented feature appears.

## Pricing Accuracy

- [ ] Normal price for 1 subject is `149 DH/month`.
- [ ] Normal pack price is `250 DH/month`.
- [ ] Launch price is `99 DH/month per subject`.
- [ ] Three-month price is `119 DH/month per subject`.
- [ ] Three-month total for 1 subject is `357 DH`.
- [ ] Three-month total for 2 subjects is `714 DH`.
- [ ] Full school year duration is `9 months`.
- [ ] Full school year price is `99 DH/month per subject`.
- [ ] Full school year total for 1 subject is `891 DH`.
- [ ] Full school year total for 2 subjects is `1782 DH`.
- [ ] The website does not imply online payment.
- [ ] Bank-transfer and WhatsApp confirmation expectations are clear.

## Visual Consistency

- [ ] Colors match `DESIGN_SYSTEM.md`.
- [ ] Typography hierarchy is consistent.
- [ ] Section spacing is consistent.
- [ ] Button styles are consistent.
- [ ] Card styles are consistent.
- [ ] Shadows remain restrained.
- [ ] Border radii use the same family.
- [ ] The page feels premium, clear, and uncluttered.

## Accessibility

- [ ] Heading levels are logical.
- [ ] Semantic landmarks are used.
- [ ] Form inputs have visible labels.
- [ ] Keyboard navigation works.
- [ ] Focus states are visible.
- [ ] Color contrast is sufficient.
- [ ] Information is not communicated by color alone.
- [ ] FAQ controls are keyboard-accessible if an accordion is used.
- [ ] Reduced-motion preferences are respected if motion is added.

## CTA Clarity

- [ ] The primary CTA is easy to find in the navbar.
- [ ] The hero CTA directs to `/waitlist`.
- [ ] Pricing CTA directs to `/waitlist`.
- [ ] Final CTA directs to `/waitlist`.
- [ ] Secondary CTA scroll behavior works.
- [ ] CTA labels are consistent with `COPYWRITING.md`.
- [ ] No CTA directs users to unavailable features.

## Lead Storage

- [ ] The selected lead destination is confirmed before production collection.
- [ ] Browser-only storage is not used as the production lead destination.
- [ ] Server-side validation is enabled when storage is connected.
- [ ] Secrets remain server-side.
- [ ] Public lead reads are blocked if Supabase is used.
- [ ] Spam protection and rate limiting are considered before launch.
- [ ] Production submission is tested end to end.

## Final Review

- [ ] There are no unused features, dependencies, or routes.
- [ ] No dashboards, authentication, or payment features were created.
- [ ] No course-platform modules were created.
- [ ] The landing page is visually reviewed on desktop and mobile.
- [ ] The waiting-list form is tested successfully.
- [ ] The launch message is consistent across all sections.

