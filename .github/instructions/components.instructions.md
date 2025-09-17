---applyTo: "src/components/\*\*/\*.tsx"
---

Component Development Instructions

This file contains instructions that automatically apply to all files in `src/components/**/*.tsx`.

General Principles

- **Strict Mode TypeScript:** Do not use `any`. Prefer explicit types, generics, and utility types (`Partial`, `Pick`, `Record`, etc.).
- **Shadcn:** all shadcn components should be stored into `src/components/shadcn/`
- **Atomic Design:** Create small, reusable components, that will be organized as follows: components that have only html tags should be placed into `src/components/atoms/`, a component that has one or more atoms or shadcn components should be placed into `src/components/molecules/` and a component that has one or more molecules should be placed into `organisms/`.
- **Templates and Pages**: the overrall structure of any page should be abstracted into one big component that will be stored on the `src/components/templates/` folder, these templates will be imported as the only layout component of a page.
- **Server Components by Default:** Only mark with `"use client"` when you need local state, effects, browser listeners, or to access the store.
- **Avoid Business Logic in Components:** Extract services, hooks, and helpers to `src/hooks/`, `src/services/`, or `src/lib/`.
- **Don't ever read or modify .env files:** you should never read nor change anything on the .env files

Component File Structure

- **File Naming:** Use `PascalCase` and end with `.tsx` (e.g., `MyButton.tsx`).
- **Exports:** Always export a named component and a default export if it makes sense:
  - `export const MyButton: FC<MyButtonProps> = () => { ... }`
  - `export default MyButton`
- **Props:** Define a `Props` or `MyButtonProps` interface with JSDoc comments when necessary.

Server vs. Client Components

- By default, components should be **Server Components** (without `"use client"`).
- Add `"use client"` only when you need to:
  - use React hooks (`useState`, `useEffect`, `useRef`)
  - interact with the DOM or browser APIs

Styling

- Use **Tailwind CSS** utilities for styling whenever possible.
- For complex components, extract classes to constants or use `clsx`/`cn` helpers (avoid long inline strings).
- Integrate and prioritize **shadcn** when there are reusable base components.

Accessibility (a11y)

- Always consider accessibility: associated labels, roles, and `aria-*` attributes when needed.
- Buttons and inputs must be keyboard navigable and have a visible focus state.

Testing

- Each component should have a test file in the same directory (e.g., `MyButton.test.tsx`). Templates don't need tests.
- Use **Jest + React Testing Library**.
- Include at least:
  - a rendering test (smoke test)
  - an interaction test (when applicable)
  - a snapshot for stable components (avoid snapshots for components with more than two variations)

Types and Validation

- Do not rely on `prop-types`; focus on **TypeScript**. For runtime validation (form inputs), use `zod`.

Internationalization

- If the component displays static text, extract strings to the project's i18n system. Do not hardcode final strings in the markup.
- use this document as a guide to internationalization implementation: https://nextjs.org/docs/pages/guides/internationalization
- this software will have the options for: US-English as its default language, Brazilian Portuguese and ES-spanish

Export Rules and Barrel Files

- Prefer exporting components directly
- Avoid exporting multiple unrelated components from the same file.

Performance Best Practices

- Memoize pure components with `React.memo` when appropriate.
- Avoid creating inline functions in props that cause unnecessary re-renders; use `useCallback` in client components.

Minimal Component Example (Server Component -> client when needed)

```tsx
// src/components/atoms/MyButton.tsx
"use client"; // only if interactivity is needed
import React from "react";

interface MyButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export const MyButton: React.FC<MyButtonProps> = ({ children, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-4 py-2 rounded bg-primary text-white focus:outline-none focus:ring"
    >
      {children}
    </button>
  );
};

export default MyButton;
```

Component PR Checklist (Minimum)

1.  Components are typed (in `strict` mode) — Done
2.  Unit tests added/updated — Done
3.  Lint and typecheck are passing (`npm run lint`, `npm run tsc --noEmit`) — Done
4.  Snapshot updated only if intentional — Done
5.  Accessibility reviewed (labels/roles/focus) — Done

Extra Tips

- Extract reusable hooks to `src/hooks/`.
- For complex interactions, prefer to split into smaller components.
- Keep components focused on a single responsibility.

---

Maintaining this Document

Update these instructions whenever you add new conventions (e.g., changes in styling, test strategy, or export patterns). They are automatically applied to files under `src/components/**/*.tsx`.
