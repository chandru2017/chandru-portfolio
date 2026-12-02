# Portfolio architecture and conventions

This reference describes the current implementation and the conventions for future feature work.
Prefer existing local patterns where a folder already has an established convention.

## Project map

```text
src/
  app/                 Next.js routes, layouts, metadata, route handlers
  components/
    layout/            Site-wide layout components
    motion/            Reusable animation and scroll primitives
    ui/                Base UI components
    ui-custom/          Portfolio-specific shared UI
  config/              Environment and site/SEO configuration
  content/             Static profile, project, skill, experience, and page content
  features/<feature>/
    components/        Feature-owned React components
    hooks/             Feature-owned client behavior
    constants/         Feature-owned icon maps or constants, when needed
    schema.ts          Feature validation schema, when needed
    types.ts           Feature-wide types, when needed
    index.ts           Public feature exports
  hooks/               Reusable application hooks
  lib/                 Small shared utilities
  store/               Redux UI state and typed store hooks
  types/               Shared domain types
```

Current feature areas include `hero`, `about`, `skills`, `experience`, `projects`, `education`,
`achievements`, `scheduler`, and `contact`.

Create only the folders a feature needs. Keep feature internals in that feature; avoid cross-feature
imports. App routes may compose features and shared application modules.

## Naming and exports

- Feature directories use concise lowercase names; use kebab-case for new multiword directories.
- React component files and exported component names use matching PascalCase, such as
  `ProjectCard.tsx` / `ProjectCard`.
- Component names describe their role and domain: `ContactForm`, `ProjectsSection`, `AchievementCard`.
  Prefer `Section`, `Card`, `Form`, or `Dialog` suffixes when they clarify the responsibility.
- Export application components and hooks as named arrow functions:

    ```tsx
    export const ExampleSection = () => {
        return <section aria-labelledby="example-heading">{/* section content */}</section>;
    };
    ```

- Hook identifiers start with `use` and use camelCase. Follow the filename convention already used in
  the target folder; avoid renaming unrelated existing files for cosmetic consistency.
- Use descriptive kebab-case filenames for non-component modules where that matches nearby code.
- Use `index.ts` as a feature's public barrel. Keep private helpers unexported.
- Use default exports only where Next.js requires them, such as route pages and layouts.

## Types and data ownership

- Keep component-only props beside the component.
- Put types shared across a feature in that feature's `types.ts`.
- Put domain types used across features in a dedicated `src/types/<domain>.ts` file and export them
  through `src/types/index.ts`.
- Keep Zod-inferred types beside their schema. Keep Redux-derived types beside the store.
- Use `import type` for type-only dependencies.
- Keep literal portfolio data in `src/content/` and consume it through `@/content`. Do not hardcode
  profile details, metrics, skills, education, project descriptions, or social links inside JSX.
- Never invent work history, outcomes, client details, certifications, or contact information. Ask
  for missing facts.

## UI, styling, and motion

- Use Tailwind utilities only. Do not add CSS modules, custom stylesheets, `<style>` blocks, or
  inline style objects; Motion values are the exception.
- `src/app/globals.css` is limited to Tailwind import, shadcn theme tokens, and the dark custom
  variant.
- Use `cn()` from `src/lib/utils.ts` to compose classes and `cva` for real component variants.
- Reuse [`src/components/ui-custom/GlassCard.tsx`](../../../../src/components/ui-custom/GlassCard.tsx)
  for glass cards; do not duplicate glass styling in feature components.
- Preserve both light and dark themes. Prefer semantic theme tokens and `dark:` variants over
  hardcoded theme-specific colors.
- Use existing primitives from `src/components/motion/` before writing section-specific animation.
  Import Motion from `motion/react`; respect reduced-motion preferences and animate only transform
  and opacity.
- For duplicated marquee tracks, use identical content and spacing so the measured loop width matches
  the repeated segment and the animation does not jump.
- Keep semantic HTML, keyboard access, visible focus, meaningful labels, and responsive layouts.

## Forms, APIs, and state

- Keep form validation in a feature schema and reuse that schema on the server when client and server
  rules must match.
- Parse all API input as `unknown` and validate it before use. Return clear client-safe errors and
  appropriate status codes.
- Do not log form contents or other personal data. Never report success until the requested operation
  actually succeeded; intentional honeypot handling may return a neutral response without processing.
- Keep secrets server-only in environment configuration; never expose API keys through `NEXT_PUBLIC_*`.
- Keep Redux for UI state such as dialogs and navigation, not static portfolio content.
- Keep domain-specific request logic in its owning feature. Avoid a reusable `useFetch` abstraction
  until multiple real use cases need the same behavior.

## Validation and scope

- Use pnpm only. Required checks are `pnpm lint` and `pnpm typecheck`; run `pnpm build` for changes
  affecting Next.js routes, server code, environment handling, or build behavior.
- Preserve the existing visual design unless the request explicitly asks for a design change.
- Do not combine feature work with unrelated refactors, content edits, dependency upgrades, or
  formatting churn.
- Read the current Next.js guide from `node_modules/next/dist/docs/` before changing Next-specific
  APIs; do not rely on older framework assumptions.
