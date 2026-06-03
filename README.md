# BoxNCase WMS — Frontend

The public-facing website and authentication frontend for the BoxNCase Warehouse
Management System. It pairs the marketing site (landing, pricing context, blog,
careers, status) with the sign-up / login flows that lead into the WMS dashboard.

## Pages

- **Marketing** — home, about, blog, careers, help, contact
- **Trust & legal** — privacy, terms, status, changelog
- **Auth** — sign up and log in

## Tech stack

| Layer     | Choice                                                |
| --------- | ----------------------------------------------------- |
| Framework | [Next.js](https://nextjs.org) (App Router)            |
| UI        | React, Tailwind CSS, [shadcn/ui](https://ui.shadcn.com) on Radix primitives |
| Forms     | React Hook Form + Zod (`@hookform/resolvers`)         |
| Analytics | `@vercel/analytics`                                   |
| Theming   | `next-themes` (light/dark)                            |
| Hosting   | Vercel                                                |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project structure

- `app/` — App Router routes (one folder per page)
- `components/ui/` — shadcn/ui component library
- `components/wms/` — WMS-specific UI and dashboard pieces
- `lib/` — utilities and shared helpers

## Related

This is the frontend companion to the [BoxNCase WMS](https://github.com/chandrasingh1623/boxncase-wms)
backend application.
