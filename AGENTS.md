# EduNexus Frontend

## Product identity

EduNexus (Learn · Manage · Thrive) is an intelligent School Management System (SMS) and Learning Management System (LMS) being developed to simplify school administration, empower educators, support students, and connect parents through an integrated digital education platform.

Intended roles are Admin, Teacher, Student, and Parent. These are product roles, not proof that role-based access control is implemented in this frontend.

The frontend owns presentation, browser interactions, client-side validation, and communication with the backend API when that integration is implemented. The backend is maintained in a separate EduNexus API repository and is the source of truth for identity, authorization, persistence, and business rules. Do not invent API routes, database fields, or backend capabilities. Inspect the API repository and its implemented contracts before integrating with it. No API client or backend endpoint is currently configured here.

## Technology

- Next.js 16 App Router, React 19, and strict TypeScript.
- Tailwind CSS v4 and shadcn/ui using the `radix-nova` style; inspect local wrappers because they may use different primitives.
- Lucide React icons.
- Biome for formatting, linting, and checks.
- Zustand for client preferences; TanStack Table v9 for tables.
- React Hook Form, `@hookform/resolvers`, and Zod for client-side forms and validation.
- Recharts, FullCalendar, dnd-kit, Motion, and Three.js/React Three Fiber for existing UI features.
- Native `fetch` is used by existing code; there is no configured API data-fetching client such as Axios or TanStack Query.

Most screens currently use local illustrative data. Do not describe a visual prototype as a connected or persistent product workflow.

## Architecture

- `src/app/(external)/`: public landing page and its colocated components.
- `src/app/(main)/auth/`: login and registration UI routes.
- `src/app/(main)/dashboard/`: dashboard routes, shell, and route-colocated components/data.
- `src/app/(main)/chat/` and `src/app/(main)/mail/`: standalone UI experiences.
- `src/components/`: reusable application components.
- `src/components/ui/` and `src/components/calendar/`: protected local UI/calendar foundations.
- `src/config/`: application configuration, including canonical URL and product metadata.
- `src/navigation/`: sidebar/navigation configuration.
- `src/stores/` and `src/lib/preferences/`: Zustand preference state and persistence.
- `src/hooks/` and `src/lib/`: shared hooks and utilities.
- `src/styles/`: global styles, flags, and theme presets.

Keep feature-specific code next to its route in `_components/`; promote code to shared directories only when it is genuinely reused. Keep pages as Server Components by default. Add Client Components only for browser APIs or interactive state.

## Development rules

- Inspect the owning route, nearby implementation, and relevant tests before changing behavior. Summarize a focused implementation plan for substantial work, then implement incrementally.
- This repository uses Next.js 16. Read the relevant installed guide under `node_modules/next/dist/docs/` before implementing Next.js features; heed version-specific guidance and deprecations.
- Read the available shadcn skill instructions before changing shadcn composition, styling, registries, presets, or `components.json`. Inspect local component source before use. If the skill is unavailable, install it with `npx skills add shadcn/ui`.
- Do not modify `src/components/ui/` or `src/components/calendar/` unless explicitly instructed. Customize at call sites instead.
- Reuse existing components and semantic theme tokens. Preserve responsive behavior, accessibility, theme switching, and existing project customizations.
- Use precise TypeScript types, existing `@/` imports, and Zod validation where appropriate. Avoid `any` and unnecessary dependencies.
- Follow Biome conventions: double quotes, semicolons, two-space indentation, sorted imports, and the configured line width.
- Never expose secrets, API keys, database credentials, or privileged tokens in frontend code. A `NEXT_PUBLIC_` value is public.
- Do not enable `src/proxy.disabled.ts` or claim authentication/authorization is active without implementing and verifying it.
- Keep changes focused. Do not replace working functionality or treat sample data as live backend data.

## Creating or extending a screen

1. Inspect the closest current screen before writing code. Finance, Infrastructure, CRM, and Analytics are useful references. Do not use routes under `(legacy)` as references for new screens unless maintaining a legacy route.
2. When reproducing a UI from a screenshot or image, follow its visual direction closely, including layout, hierarchy, spacing, component structure, and important details. Implement it with existing components and semantic theme tokens. If a color is unavailable or explicitly requested, use a named Tailwind color rather than arbitrary hex, RGB, HSL, or OKLCH values.
3. Reuse the existing dashboard shell, local components, layout controls, and theme tokens.
4. Break new pages into focused components inside the route's `_components/` directory. Keep `page.tsx` focused on composing those pieces.
5. Keep `page.tsx` as a Server Component by default. Move interactive or browser-dependent code into a dedicated Client Component.
6. Add a screen to `src/navigation/sidebar/sidebar-items.ts` when it belongs in dashboard navigation.
7. Decide information hierarchy before choosing widgets; let the content determine page structure.
8. Preserve the established visual rhythm where it fits: compact spacing, clear typography hierarchy, responsive action rows, and grids that collapse cleanly on small screens.
9. Choose widgets based on the content and workflow. Use cards, resource rows, meters, charts, tabs, empty states, or actions only where they communicate the information clearly and fit the application.
10. Match nearby screens in density, borders, radius, spacing, content width, and responsive behavior.
11. Use semantic theme tokens so screens work with light mode, dark mode, and existing theme presets.
12. Handle relevant loading, empty, error, disabled, and overflow states.
13. Keep screens accessible with semantic HTML, keyboard support, visible focus states, labels, and appropriate ARIA attributes.

## Commands

Use the repository's declared package manager, pnpm (`packageManager` in `package.json`), and scripts in `package.json`:

```bash
pnpm install
pnpm dev
pnpm lint
pnpm check
pnpm exec tsc --noEmit
pnpm build
pnpm start
pnpm run generate:presets
```

`pnpm format` and `pnpm check:fix` modify files. There is no automated test script. Run relevant lint, type-check, and build checks after changes when requested or required by the task, and report any command that could not be completed. The `deploy` script invokes `opennextjs-cloudflare`, which is not currently declared in `package.json`; verify that deployment tooling before relying on it.

## Implementation workflow

1. Inspect repository instructions, current worktree changes, and the closest owning code.
2. Verify actual behavior and contracts before replacing or documenting them.
3. State a focused plan for substantial changes.
4. Make small, scoped edits that preserve user changes and existing architecture.
5. Run the narrowest relevant check first, then required broader checks.
6. Report files changed, decisions, validation results, and remaining issues.

## Contributions

Follow `CONTRIBUTING.md` for the repository workflow and contribution guidance.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
