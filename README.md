# Al Mamun Hossen Portfolio

Next.js portfolio starter with a Sanity Studio admin area, portfolio and blog schemas, image upload fields, and a protected contact API.

## Included
- Next.js App Router + TypeScript + Tailwind CSS
- Sanity Studio mounted at `/studio`
- Portfolio project content type with cover image and gallery uploads
- Blog post content type with cover image, body, category, tags and SEO fields
- Homepage reads published projects and posts from Sanity when configured
- Blog article route scaffold
- Contact API route using Resend
- Honeypot spam trap and optional Cloudflare Turnstile server verification
- SEO metadata

## 1. Install and run
Use Node.js 20.9+.
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open `http://localhost:3000`.

## 2. Configure Sanity
1. Create a project at https://www.sanity.io/manage.
2. Copy the project ID into `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. Choose dataset `production`.
4. Start the app and open `/studio`.
5. Sign in with an authorized Sanity account.
6. Create Portfolio Projects and Blog Posts. Images are uploaded to the Sanity asset library.

The Studio route uses Sanity authentication. Do not create a public write token or expose a Sanity write token in browser code. Keep the dataset read-only from the public site; manage content only through authenticated Studio.

## 3. Contact form setup
1. Create a Resend account at https://resend.com and verify a sending domain.
2. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` to `.env.local` and your Vercel project environment variables.
3. Create a Cloudflare Turnstile widget at https://dash.cloudflare.com/ and add its site key and secret key.
4. The contact form renders the Turnstile widget when a site key is configured and sends its token to the API. The API verifies it server-side. Configure both keys before enabling the check in production.
5. Add a production rate limiter (for example Upstash Redis) before public launch. The included honeypot and Turnstile reduce automated spam, but do not replace a production rate limiter. Add an edge-compatible rate limiter (for example Upstash Redis) before public launch.

## 4. Deploy
- Push the project to a GitHub repository.
- Import the repository into Vercel.
- Add all environment variables in Vercel.
- Connect `almamunhossen.com` in Vercel and update DNS as instructed.
- Use HTTPS and enable 2FA on GitHub, Sanity and Vercel.

## Important implementation notes
- This project is intended for Vercel, not GitHub Pages. GitHub Pages cannot run the Next.js API route used by the contact form.
- Blog detail renders Sanity Portable Text content and inline images.
- The Turnstile UI integration and production-grade rate limiting are deployment tasks, not yet complete.
- Replace all sample text, email addresses and placeholder portfolio content before publishing.
