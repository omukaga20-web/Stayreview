# hotel-review-rewards

A modern hotel review platform that helps travelers discover verified stays and reward guests for thoughtful reviews.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Admin sign-in

The admin console at `/admin` requires a server-side sign-in. Configure these
environment variables in `.env.local` for local development and in the Vercel
project settings for each deployment environment:

```dotenv
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=use-a-unique-password-with-at-least-16-characters
ADMIN_SESSION_SECRET=use-a-random-secret-with-at-least-32-characters
```

Generate a session secret with `openssl rand -base64 32`. Use a unique,
high-entropy admin password; never commit real credentials. After setting the
variables, restart the development server or redeploy on Vercel. Admin sessions
are signed, HTTP-only cookies that expire after eight hours.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
