# EduNexus

### Learn · Manage · Thrive

EduNexus is an intelligent School Management System (SMS) and Learning Management System (LMS) designed to simplify school administration, empower educators, support students, and connect parents through an integrated digital education platform.

This repository contains the EduNexus frontend. It is an evolving product prototype, not a fully connected school information system. The application currently demonstrates its landing experience, dashboard layouts, account-form UI, theme preferences, and illustrative workflows. Backend integration and persistent school operations remain planned.

## Product objectives

EduNexus is being developed toward a unified platform for:

- School administration and management.
- User and role management.
- Academic years, classes, and subjects.
- Teacher and student management.
- Timetables and academic scheduling.
- Examinations and assessments, including educator-reviewed AI-assisted workflows.
- Learning management and parent engagement.
- Notifications, reporting, and analytics.

These are product objectives, not a claim that every workflow is implemented. The intended user roles are Admin, Teacher, Student, and Parent; role-specific authorization is not currently implemented.

## Current implementation status

**Present in this frontend:** a responsive public landing page; dashboard and feature UI prototypes; locally defined sample data; theme and layout preferences; and login/registration screens with client-side form validation. The AI examination workflow on the landing page is illustrative.

**Not connected or not implemented:** authentication, authorization, server-side sessions, school data persistence, live SMS/LMS workflows, notification delivery, and AI examination generation. Login and registration currently validate in the browser and display a demonstration toast; they do not send credentials to a server. The disabled proxy file is not an access-control mechanism.

## Technology stack

- Next.js 16 App Router, React 19, and TypeScript 6.
- Tailwind CSS v4 and shadcn/ui (`radix-nova` style).
- Lucide React icons.
- Zustand for preferences and TanStack Table v9 for table experiences.
- React Hook Form, `@hookform/resolvers`, and Zod for forms and client-side validation.
- Biome for linting, formatting, and checks.
- Existing visualization and interaction packages include Recharts, FullCalendar, dnd-kit, Motion, and Three.js with React Three Fiber.
- Native `fetch` is used in selected UI code. No backend API client or query library is configured.

## Project structure

```text
src/
  app/
    (external)/       Public landing route and colocated components
    (main)/auth/       Login and registration UI
    (main)/dashboard/ Dashboard shell and feature routes
    (main)/chat/       Chat UI prototype
    (main)/mail/       Mail UI prototype
  components/          Shared application components
  config/              Product and runtime configuration
  hooks/               Shared hooks
  lib/                 Utilities, preferences, and app-icon generation
  navigation/          Sidebar configuration
  scripts/             Theme and preference bootstrap scripts
  server/              Preference cookie server actions
  stores/               Zustand preference store
  styles/               Theme presets and global style assets
```

Feature-specific components, schemas, and sample data live alongside the route that owns them in `_components/` directories.

## Requirements

- Node.js compatible with the installed Next.js 16 release.
- pnpm 12.23.0, as declared in `package.json`.

## Local development

```bash
git clone https://github.com/ZakariAdamu/edunexus-frontend.git
cd edunexus-frontend
```

```bash
pnpm install
pnpm dev
```

The development server is available at [http://localhost:3000](http://localhost:3000).

### Environment configuration

The canonical frontend URL defaults to `https://edunexus-omega.vercel.app`. To override it locally, create `.env.local`:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_AUTH_LOGIN_IMAGE_URL=https://your-image-host.com/edunexus-login-school.jpg
NEXT_PUBLIC_AUTH_REGISTER_IMAGE_URL=https://your-image-host.com/edunexus-register-school.jpg
```

All three values are public. The URL is used for canonical metadata, structured data, the sitemap, robots metadata, and the web manifest. The optional login and registration image URLs populate the authentication photo panel; missing or failed images show the branded fallback. No backend API URL or credentials are currently configured. Never put secrets in `NEXT_PUBLIC_` variables.

Browser and Apple touch icons are generated from `src/app/icon.tsx` and `src/app/apple-icon.tsx`; there are no separate favicon image files to configure.

## Development commands

| Command                     | Purpose                                                         |
| --------------------------- | --------------------------------------------------------------- |
| `pnpm dev`                  | Start the Next.js development server.                           |
| `pnpm build`                | Create the production build.                                    |
| `pnpm start`                | Serve the production build locally.                             |
| `pnpm lint`                 | Run Biome lint checks.                                          |
| `pnpm check`                | Run Biome checks, including formatting.                         |
| `pnpm format`               | Format files in place with Biome.                               |
| `pnpm check:fix`            | Apply Biome fixes in place.                                     |
| `pnpm exec tsc --noEmit`    | Run TypeScript checking; there is no dedicated package script.  |
| `pnpm run generate:presets` | Generate theme presets.                                         |
| `pnpm run deploy`           | Invoke the configured OpenNext Cloudflare build/deploy command. |

There is no automated test script at present. The deploy script references `opennextjs-cloudflare`, which is not listed as a project dependency; confirm the deployment environment provides it before using that script. The deployed frontend currently uses the canonical Vercel URL above.

## Backend API integration

The frontend is intended to integrate with a separate EduNexus backend API repository. That API, not this UI repository, should define authentication, authorization, persisted school records, and business rules. No API base URL, endpoint contract, or client is configured here yet. Before implementing integration, verify the backend repository’s current routes, request/response schemas, authentication model, and CORS policy; document the agreed public API configuration here once available. Do not infer endpoints or database fields from mock data.

## Authentication and authorization

The current login and registration pages are presentation prototypes. React Hook Form and Zod validate inputs in the browser, and submission produces a local toast; no credentials are sent to an authentication service. There is no session/token handling or role-based route protection. `src/proxy.disabled.ts` is intentionally inactive. The intended Admin, Teacher, Student, and Parent roles require backend authorization and corresponding frontend integration before they can be described as supported roles.

## Planned milestones

1. Agree and document the backend API contract, environment configuration, and authentication/session flow.
2. Implement account onboarding, authorization, and role-aware experiences for Admin, Teacher, Student, and Parent.
3. Connect school setup, academic years, classes, subjects, teacher/student records, and timetables to persisted API data.
4. Build connected examinations, assessments, LMS, and parent-engagement workflows; add AI assistance only with an implemented service and educator review.
5. Integrate notifications, reporting, and analytics, then add automated coverage for critical workflows.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the repository workflow and implementation conventions. Keep changes scoped, document whether behavior is implemented or planned, and do not modify `src/components/ui/` or `src/components/calendar/` without explicit instruction.

## Attribution and license

EduNexus is the product identity of this repository. The frontend originated from the Studio Admin dashboard template by Mohammed Arham Khan. The original MIT license and its copyright notice are retained in [LICENSE](LICENSE); that attribution is not an EduNexus product endorsement.
