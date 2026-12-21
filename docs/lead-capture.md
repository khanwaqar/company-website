# Lead capture configuration

The website's `/api/leads` Vercel function stores enquiries in a Supabase Postgres table and sends an email notification through Resend. It returns success only after Supabase confirms the insert. If email notification fails after storage succeeds, the API still confirms storage and reports that notification failed; inspect the database and provider logs.

## Provisioning checklist

No service has been provisioned by this repository change. Before enabling live capture:

1. Create/approve a Supabase project and run `supabase/leads.sql` in its SQL editor.
2. Create/approve a Resend account, verify an appropriate sender domain, and set `RESEND_API_KEY`, `LEAD_TO_EMAIL`, and `LEAD_FROM_EMAIL`.
3. Add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and the Resend variables as Vercel **server-side environment variables** for the intended deployment environments. Never use a `VITE_` prefix or expose either secret key to browser code.
4. Redeploy and test a submission, verify the row in the private `leads` table and the notification email, and confirm a failed database request is shown as an error rather than success.

The endpoint checks request method, same-origin host, body size, basic field constraints, and a honeypot field. These measures do not replace a managed rate limit or abuse monitoring; configure those at the hosting/WAF layer before broad promotion. Do not collect sensitive personal or payment data in the free-text field.

## Data retained

The schema stores the submitted name, email, optional company and interest, budget/timeline, message, page source, submission type and server timestamp. Define a retention period and privacy notice before accepting real enquiries.
