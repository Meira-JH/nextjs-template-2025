# Copilot Instructions for vivae-b2b-admin-front

This document provides essential context for AI agents working in this Next.js 15 application.

- Use **TypeScript strict mode**.
- Avoid `any` type. Use generics, utility types, or explicit interfaces.
- Keep answers **concise and technical**.
- Always provide **alternative solutions** when relevant.
- No unnecessary explanations. Prioritize **code snippets**.
- **Don't ever read or modify .env files:** you should never read nor change anything on the .env files

## Project Architecture

- **Atomic Design Structure**: Components are organized following Atomic Design principles:
  - `src/components/atoms/`: Basic UI components
  - `src/components/molecules/`: Combinations of atoms
  - `src/components/organisms/`: Complex UI sections
  - `src/components/templates/`: Page layouts
- **Server/Client Component Pattern**:
  - Server Components (default) for static/data-fetching operations
  - Client Components (marked with 'use client') for interactive features
  - Example: See `src/components/templates/ExampleTemplate` for server-side data fetching pattern
  - Example: See `src/components/molecules/ExampleClientCounter` for client-side state management
  - **Shadcn:** all shadcn components should be stored into `src/components/shadcn/`
  - **Atomic Design:** Create small, reusable components, that will be organized as follows: components that have only html tags should be placed into `src/components/atoms/`, a component that has one or more atoms or shadcn components should be placed into `src/components/molecules/` and a component that has one or more molecules should be placed into `organisms/`.
  - **Templates and Pages**: the overrall structure of any page should be abstracted into one big component that will be stored on the `src/components/templates/` folder, these templates will be imported as the only layout component of a page.

## State Management

- use the Context API for all data fetched server-side or global state data
- use react hooks to manage state necessary for a single component. If it is necessary you can use prop drilling to feed children components

## Internationalization

- This software has to use internationalization. Do not hardcode final strings in the markup.
- use this document as a guide to internationalization implementation: https://nextjs.org/docs/pages/guides/internationalization

## Key Development Workflows

```bash
# Development
yarn dev          # Runs with turbopack
yarn test         # Watch mode with Jest
yarn test:details # Verbose test output

# Production
yarn build
yarn start
```

## Testing Conventions

- 90%+ test coverage required for store functions
- Snapshot testing for components
- Tests location: `__tests__/` directory matching component structure
- Example test: `__tests__/atoms/Button.test.tsx`

## UI Framework Integration

- TailwindCSS for styling
- Shadcn for UI components
- Components are themed via `components.json`

## Authentication & Authorization

- NextAuth.js v5 beta integration
- JWT-based authentication
- Configuration in `src/auth.config.ts` and `src/auth.ts`

## Critical Patterns

1. **Server Component Priority**: Default to Server Components unless component needs:

   - Client-side interactivity
   - Browser APIs
   - Global state access

2. **Data Fetching**:

   - Use native `fetch` in Server Components
   - Avoid multiple nested data fetches
   - Example in `ExampleTemplate.tsx`

3. **Form Handling**:
   - Use `react-hook-form` with `@hookform/resolvers`
   - Validation schemas in respective component directories

## Integration Points

- External API communication via Redux RTK Query
- Firebase integration for specific features
- reCAPTCHA v3 integration for forms

When modifying code, maintain these conventions and patterns. Refer to example components when uncertain about implementation approaches.
