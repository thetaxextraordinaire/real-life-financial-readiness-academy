# Auth email templates

Adriane pastes these into Supabase. The app does not send them itself.

1. Open the Supabase project **Real Life Readiness Academy**.
2. Go to **Authentication → Emails**.
3. Open **Magic Link**. Replace the message body with the HTML in `emails/magic-link.html`. The subject can be `Your sign-in link`.
4. Open **Confirm signup**. Replace the message body with the HTML in `emails/confirm-signup.html`. The subject can be `Confirm your email`.
5. Leave `{{ .ConfirmationURL }}` exactly as written. Supabase fills in the link.
6. Under **Authentication → SMTP**, paste the Resend SMTP host, port, username, and password from the Resend account. Do not put that password in this repo.
7. Under **Authentication → URL Configuration**, set Site URL to `https://real-life-financial-readiness-acade.vercel.app` and add each Vercel preview URL you want to use as an additional redirect URL.

Later server mail uses the env var `RESEND_API_KEY` in Vercel. Phase 1 does not send mail from the app server.

## Env var names (values go in Vercel, not in this repo)

Project → Settings → Environment Variables:

- `SUPABASE_SERVICE_ROLE_KEY` — server only. Lets `/api/account` write a test enrollment.
- `RLRA_TEST_EMAILS` — comma-separated emails that should be unlocked before payment.
- `RESEND_API_KEY` — later. Not used by Phase 1 sign-in.

Optional, already defaulted in code: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`.

The Resend SMTP password goes in the Supabase dashboard (step 6), not in Vercel.
