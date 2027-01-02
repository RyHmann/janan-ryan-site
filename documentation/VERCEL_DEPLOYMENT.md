# Vercel Deployment

This repository uses Astro's Vercel serverless adapter. It supports the RSVP access route,
session cookie, and API endpoints that cannot run on GitHub Pages.

## Before the first deploy

1. Create a Vercel project by importing `RyHmann/janan-ryan-site` from GitHub.
1. Keep the detected Astro settings: install command `npm ci`, build command `npm run build`, and
   output directory `dist`.
1. Set `main` as the production branch. Other branches should deploy as previews.
1. Add these environment variables for **Production** and, when testing RSVP there, **Preview**:

   ```text
   SUPABASE_URL
   SUPABASE_SERVICE_ROLE_KEY
   RSVP_SESSION_SECRET
   RSVP_SESSION_TTL_DAYS
   OAKS_DISCOUNT_CODE
   TRYP_DISCOUNT_CODE
   ```

   The first four are server-only. Do not give them a `PUBLIC_` prefix and do not put their values
   in the repository.

1. Ensure Supabase is set up and migrated as described in
   [NEXT_STEPS_SUPABASE.md](./NEXT_STEPS_SUPABASE.md).

## Preview validation

Use a Vercel preview URL before changing DNS. Verify:

- guide pages return successfully;
- `/rsvp` loads and unauthenticated `GET /api/rsvp` returns `401`;
- a test invitation sets its secure session cookie, redirects to `/rsvp`, and can save a response;
- invalid and revoked invitation links fail safely;
- expired browser sessions can be renewed using the original invitation link; and
- API responses have `Cache-Control: no-store`.

## Invitation expiry removal

The migration `20270102000000_remove_invitation_expiry.sql` removes the expiry column and replaces
the bulk invitation import RPC. It preserves existing invitation tokens and revocations, including
previously expired invitations that were never revoked.

Apply this migration to the target Supabase database and deploy the matching application version
together. Earlier application versions depend on the removed column and RPC signature. Verify
an existing invitation, a new invitation, the guest CSV import, and a revoked link after rollout.

## Gift registry payment configuration

Set the following server-only environment variables in Vercel's project settings for Production.
Use dummy values in Preview or local development when testing the registry.

| Environment variable | Value |
| --- | --- |
| `REGISTRY_GBP_ACCOUNT_NAME` | UK bank account holder name |
| `REGISTRY_GBP_SORT_CODE` | UK sort code |
| `REGISTRY_GBP_ACCOUNT_NUMBER` | UK account number |
| `REGISTRY_NZD_ACCOUNT_NAME` | NZ bank account holder name |
| `REGISTRY_NZD_ACCOUNT_NUMBER` | NZ bank account number |
| `REGISTRY_VENMO_USERNAME` | Venmo username, with or without `@` |

Keep the account numbers as text to preserve leading zeros, and set all fields for each bank
account before sharing it. Leave the variables blank for any method that is still being prepared.
The registry will display the configured methods after validating a guest session through
`GET /api/registry`. Keep actual payment values out of public content files and Git.

Deploy after adding or changing variables so the function uses the new configuration. Verify
that a private browser window receives `401` from `/api/registry`, and that an existing invitation
allows the guest to reveal and copy the intended payment details. Payment details responses use
`Cache-Control: private, no-store`.

## Production cutover

1. Add `jananandryan.info` (and `www` if it is used) in the Vercel project.
1. Update the domain's DNS records to the values Vercel provides.
1. Confirm HTTPS, canonical redirects, and the RSVP workflow on the production domain.
1. After the Vercel deployment is proven, disable GitHub Pages and remove the GitHub Pages workflow
   in a separate change.

Keeping the current GitHub Pages workflow until step 4 avoids taking the site offline during
migration.
