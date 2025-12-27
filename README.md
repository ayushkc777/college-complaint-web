# College Complaint System

Student portal for submitting, tracking, and resolving campus complaints.

## Sprint 1 — Auth Design (Frontend)

This repository implements Sprint 1 (Auth Design) requirements:

- Pages:
  - `/` - Home (landing)
  - `/login` - Login page (validated with Zod)
  - `/register` - Register page (validated with Zod)
  - `/auth/dashboard` - Dummy dashboard with an Empty State
- Component separation: forms are under `components/forms`.
- Zod schemas live in `lib/validation` and are used on both client and server.
- Minimal API mocks: `app/api/auth/login` and `app/api/auth/register` (Sprint 1 demo endpoints)

## Local development

Install and run:

```bash
npm install
npm run dev
```

Open http://localhost:3000

## How to demonstrate Sprint 1 (for submission)

- Create a branch (e.g., `auth-design`), make at least 10 commits with descriptive messages.
- Push to GitHub and share a public repo link.
- Record an unlisted YouTube video (3–5 minutes, English) showing:
  - The four required pages
  - Form validation behavior (Zod errors)
  - Submitting forms (shows mock API calls)

## Notes

- API endpoints are mocks for demo purposes — replace with real auth backend in later sprints.
- After the TypeScript server picks up installed packages, you can remove `types/custom-modules.d.ts` if desired.
# college-complaint-web
