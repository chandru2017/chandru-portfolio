---
name: portfolio-feature-development
description: Use when adding, modifying, or refactoring features in this portfolio, or when generating a similar portfolio and needing its implemented architecture, naming, and engineering practices.
---

# Portfolio feature development

Use this skill for ongoing work in the existing portfolio: new features, behavior changes,
component updates, refactors, and bug fixes. The skills `01-foundation` through `09-final-polish`
describe the initial build sequence; do not rerun them as a substitute for inspecting the current
implementation.

For a similar portfolio built from scratch, use this skill as the engineering and code-structure
reference, and use `01-foundation` through `09-final-polish` for the initial build sequence. Use only
facts and assets supplied for that new portfolio; do not copy this owner's personal content.

Before changing code:

1. Read `.github/copilot-instructions.md` and `references/architecture.md`.
2. Inspect the requested feature, its barrel export, related content, and any shared components or
   hooks it already uses. Treat the current source as the implementation truth when an older setup
   skill differs from it.
3. Check `git status` and preserve unrelated user changes.
4. Confirm whether the request includes design changes. The visual design is finalized; preserve
   markup, spacing, colors, and interaction unless the user specifically asks to change them.
5. If content or behavior depends on missing personal facts, ask rather than inventing details.

Implement the smallest complete change:

- Keep feature-specific UI, hooks, schemas, and state inside `src/features/<feature>/`.
- Put reusable site-wide primitives in `src/components/`; reuse existing UI, layout, and Motion
  components before creating new ones.
- Keep static portfolio facts in `src/content/`, not in rendered components.
- Keep shared domain types in `src/types/`; keep component-private props, schema-inferred types, and
  store-derived types with their owners.
- Keep features independent. Do not import one feature directly from another; move genuinely
  shared code to `src/components/`, `src/lib/`, `src/types/`, or `src/content/` as appropriate.
- Use named arrow-function exports for application components, hooks, and helpers. Use framework-
  required exports in Next.js files where necessary.
- Keep Server Components by default. Add `"use client"` only for client-side state, effects, browser
  APIs, or interactive Motion behavior.
- Do not add a generic abstraction for a single use case. Extract shared behavior when real callers
  need it.

When a change touches Next.js APIs, read the matching guide under
`node_modules/next/dist/docs/` first; this project uses Next.js 16. When adding a dependency, confirm
that an existing package cannot solve the need and use pnpm only.

Validate the requested behavior, not just compilation:

1. Run `pnpm lint` and `pnpm typecheck`.
2. Run `pnpm build` for changes to routes, server behavior, environment handling, metadata, or
   framework configuration.
3. Run focused existing tests when the affected behavior has them. Do not add a test framework just
   for a small change.
4. Review the final diff for unrelated visual or content changes.
5. Do not commit or push unless explicitly requested.

For code placement, names, UI patterns, types, and server-side conventions, follow
[`references/architecture.md`](./references/architecture.md).

Example request: “Use the portfolio feature-development skill to update the contact flow. Keep the
current design, follow the architecture reference, and run the required checks.”
