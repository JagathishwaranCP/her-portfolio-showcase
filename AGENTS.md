# Agent instructions

## Project rules
- All site wording lives in `src/lib/site-content.ts`; pages read from it. Why: one place to update copy.
- All nav sections are on the single landing page at `/`, with shared header/footer in `__root.tsx`. Previous section routes redirect to the corresponding anchors.
- Contact form submits through `src/lib/contact.functions.ts`: stores in `contact_submissions`, then sends an optional owner notification when email is configured.
