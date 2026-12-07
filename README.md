# Ugwu Gideon — Full-Stack Portfolio

A portfolio monorepo split into `frontend/` and `backend/`. The React, TypeScript, Vite, and Tailwind app lives in `frontend/`; the contact serverless function lives in `backend/api/`.

 ## Features

- React 18 + TypeScript with Vite in `frontend/`
- Tailwind CSS for responsive styling
- Vercel serverless contact API in `backend/`
- Dedicated Home, About, Projects, Skills, Experience, and Contact pages
- Persistent light/dark theme switch
- Responsive, mobile-first layout and accessible components
- Resume download link wired to `frontend/public/resume.pdf`

 ## Local Setup

1. Install both workspace dependencies from the repository root

```bash
npm install
```

2. Start dev server

```bash
npm run dev
```

Open http://localhost:5173

3. Build for production

```bash
npm run build
```

4. Preview production build

```bash
npm run preview
```

## Development notes

- Replace content in `frontend/src/data/projects.ts` with current project details and links.
- Add each project's repository URL in its `github` field and deployed site URL in `demo`; those links appear on the project card and case-study page when set.
- Put your resume PDF and project images in `frontend/public/`.
- The contact form posts to `/api/contact` by default. When frontend and backend are deployed separately, set `VITE_API_BASE_URL` in the frontend deployment to the backend's base URL.

### Wire contact form to email (Vercel + SendGrid example)

The Vercel serverless function at `backend/api/contact.ts` uses SendGrid to route incoming messages to your email. Deploy `backend/` as a Vercel project with its root directory set to `backend`, and deploy `frontend/` separately with its root directory set to `frontend`. Configure these variables on the backend deployment:

1. Add SendGrid API key and emails as environment variables in Vercel (or your hosting platform):

```
SENDGRID_API_KEY=<<your-sendgrid-api-key>>
CONTACT_TO_EMAIL=your.email@example.com
SENDGRID_FROM_EMAIL=no-reply@yourdomain.com
FRONTEND_ORIGIN=https://your-frontend-domain.example
```

Set `VITE_API_BASE_URL` in the frontend deployment to the backend deployment URL. The function expects a JSON POST with `{ name, email, message }`.

## Type checking & formatting

- Type-check both workspaces: `npm run typecheck`
- Lint/format: configure and run your preferred tools (Prettier/ESLint) if desired.

## Git workflow suggestions

- Use feature branches and open PRs for content and code changes.
- Replace placeholder values in a branch, preview locally, then merge.

## Next steps (recommended)

1. Replace placeholders and add real project screenshots and results.
2. Set the frontend and backend deployment environment variables.
3. Tailor SEO meta tags in `frontend/index.html` and add structured data for better recruiter visibility.

---
