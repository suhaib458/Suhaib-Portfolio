# Resend contact setup

The contact route uses the official Resend Node SDK. `RESEND_API_KEY` is required on the server; there is no FormSubmit fallback.

1. Create or sign in to a Resend account. For initial tests with the default `onboarding@resend.dev` sender, the account email must match the fixed portfolio recipient, `ghvvffvvugh@gmail.com`.
2. Create a sending-only API key and store it in Vercel project Settings → Environment Variables as `RESEND_API_KEY` for Production. Never commit it or put it in a `NEXT_PUBLIC_` variable.
3. For production sending, verify a domain you own in Resend and configure `CONTACT_FROM_EMAIL`, for example `Suhaib Portfolio <contact@your-domain.com>`. The default Resend domain is for tests to your own account email only.
4. Redeploy, send a contact form test, and verify its arrival in the recipient inbox. Provider acceptance alone does not confirm inbox delivery.

The form recipient is fixed in `profile.email`; a visitor supplies only a reply-to address. No automatic reply is sent to visitors.

Run server tests with `node --test scripts/contact.test.mjs`.
