# Contributing to EduNexus

Thanks for contributing to the EduNexus frontend. This repository is an evolving School Management System and Learning Management System frontend; many dashboard screens still use local illustrative data.

## Before making changes

- Read [AGENTS.md](AGENTS.md) for project architecture, Next.js/shadcn guidance, and protected directories.
- Inspect the current implementation and existing worktree changes before replacing code.
- For backend integration, inspect the separate EduNexus API repository and verify its actual contract. Do not infer endpoints, fields, or authorization behavior from frontend fixtures.
- Keep implemented functionality distinct from planned product capabilities in UI copy and documentation.

## Local setup

Use pnpm 12.23.0, as declared by the project:

```bash
pnpm install
pnpm dev
```

The development server starts at [http://localhost:3000](http://localhost:3000). Set `NEXT_PUBLIC_APP_URL` in `.env.local` only when overriding the default canonical frontend URL; it is public configuration, not a secret.

## Project layout

- Public landing page: `src/app/(external)/`
- Authentication UI: `src/app/(main)/auth/`
- Dashboard routes: `src/app/(main)/dashboard/`
- Dashboard-local components and data: each route's `_components/`
- Shared application components: `src/components/`
- State/preferences: `src/stores/` and `src/lib/preferences/`
- Themes: `src/styles/presets/`

Keep feature-specific code colocated until it is reused. Keep pages as Server Components unless client-side interaction or browser APIs require a Client Component.

## Development checks

```bash
pnpm lint
pnpm check
pnpm exec tsc --noEmit
pnpm build
```

There is no automated test script yet. Run the checks relevant to the change and include their results in the pull request. `pnpm format` and `pnpm check:fix` modify files.

## Contribution workflow

1. Create a focused branch for the change.
2. Describe the behavior and implementation plan before substantial work.
3. Follow TypeScript, accessibility, responsive design, semantic theme-token, and Biome conventions.
4. Reuse existing components and avoid unnecessary dependencies.
5. Do not modify `src/components/ui/` or `src/components/calendar/` unless explicitly authorized.
6. Use a conventional commit prefix such as `feat:`, `fix:`, `docs:`, or `chore:`.
7. Open a pull request with a concise summary, verification results, and screenshots for material visual changes.

## Product and security boundaries

The intended roles are Admin, Teacher, Student, and Parent, but frontend route visibility is not authorization. Do not put credentials, database details, private API keys, or privileged tokens in frontend code or `NEXT_PUBLIC_` environment variables. Login and registration currently demonstrate client-side validation only.

## License and attribution

The original MIT license and its copyright notice are retained in [LICENSE](LICENSE). This codebase originated from the Studio Admin dashboard template by Mohammed Arham Khan; EduNexus is the current product identity.
