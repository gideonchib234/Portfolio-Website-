 # Ugwu Gideon — MERN Stack Portfolio

 A modern, recruiter-focused portfolio website for a MERN-stack developer. Built with Vite, React, TypeScript and Tailwind CSS, this project showcases projects, skills, experience, and an easy way for recruiters to contact you.

 ## Features

- React 18 + TypeScript with Vite for fast local development
- Tailwind CSS (dark mode via `class`) for rapid, accessible UIs
- Client-side routing with `react-router-dom` and dedicated pages:
	- `/` — Home (hero, highlights, featured projects)
	- `/about` — About
	- `/skills` — Skills
	- `/projects` — Projects list
	- `/projects/:slug` — Project case study
	- `/experience` — Experience
	- `/contact` — Contact form
- Responsive, mobile-first layout and accessible components
- Resume download link wired to `public/resume.pdf` (replace with your file)

 ## Local Setup

1. Install dependencies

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

- Replace placeholder content in `src/data/projects.ts` and project case studies under `src/pages/ProjectCase.tsx` with real metrics, screenshots (place under `public/`) and links to demos / GitHub.
- Put your resume PDF at `public/resume.pdf` to enable the download button in the nav and resume section.
- The contact form is currently a client-side placeholder. To receive messages, add a server endpoint (Netlify/Vercel function or small Express/Serverless API) and update `src/components/ContactForm.tsx` to `POST` to that endpoint.

### Wire contact form to email (Vercel + SendGrid example)

This project includes a sample Vercel serverless function at `api/contact.ts` that uses SendGrid to route incoming messages to your email. To enable it:

1. Add SendGrid API key and emails as environment variables in Vercel (or your hosting platform):

```
SENDGRID_API_KEY=<<your-sendgrid-api-key>>
CONTACT_TO_EMAIL=your.email@example.com
SENDGRID_FROM_EMAIL=no-reply@yourdomain.com
```

2. Deploy to Vercel (or adapt function for Netlify). The function expects a JSON POST with `{ name, email, message }` from the front-end.

3. The front-end already posts to `/api/contact`; no additional client changes are needed.

If you prefer SMTP, Nodemailer or another provider, tell me which service and I will provide an implementation and environment instructions.

## Type checking & formatting

- Type-check: `npx tsc --noEmit`
- Lint/format: configure and run your preferred tools (Prettier/ESLint) if desired.

## Git workflow suggestions

- Use feature branches and open PRs for content and code changes.
- Replace placeholder values in a branch, preview locally, then merge.

## Next steps (recommended)

1. Replace placeholders and add real project screenshots and results.
2. Wire the contact form to a serverless endpoint to accept messages.
3. Tailor SEO meta tags in `index.html` and add structured data for better recruiter visibility.

---
