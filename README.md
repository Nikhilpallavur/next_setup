# Next setup

A modern, scalable, and production-ready web application built with **Next.js App Router**, **Tailwind CSS**, and **TanStack Query**, following industry-standard architecture and best practices.

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (Design Tokens + Dark Mode)
- **Data Fetching:** @tanstack/react-query
- **State Management:** React Query (server state)
- **Error Handling:** React Error Boundaries + Next.js `error.tsx`
- **Code Quality:** ESLint + Prettier
- **Git Hooks:** Husky + lint-staged
- **Package Manager:** pnpm

---

## Project Structure

```txt
src/
├── app/
│   ├── layout.tsx          # Root layout (Server Component)
│   ├── page.tsx            # Home page
│   ├── error.tsx           # Server-side error boundary
│
├── components/
│   ├── ui/                 # Button, Card, Text, Image, etc.
│   ├── layout/             # Header, Footer
│   └── system/             # Global ErrorBoundary
│
├── providers/
│   └── AppProviders.tsx    # React Query + ErrorBoundary (Client)
│
├── hooks/
│   ├── useUserProfile.ts
│   └── useUpdateProfile.ts
│
├── services/
│   ├── user.service.ts
│   └── external.service.ts
│
├── lib/
│   ├── api.ts              # API fetch wrapper (auth + refresh)
│   ├── auth.ts             # Token helpers
│   ├── queryClient.ts      # React Query config
│   └── constants.ts
│
├── styles/
│   └── theme.css           # CSS variables (light/dark)
│
├── types/
│   └── user.ts
```

---

## Design System

### Tailwind Tokens

All spacing, colors, fonts, and shadows are centralized using **design tokens**.

Examples:

```tsx
px - button - x - md;
py - card - y - lg;
bg - card;
text - text - secondary;
```

This ensures:

- Consistent UI
- Easy theming
- Zero magic numbers

---

## Dark / Light Mode

- Uses `darkMode: "class"`
- Controlled via CSS variables
- Supports:
  - System theme
  - Manual toggle

- Component-level overrides supported

---

## API Architecture

### `apiFetch` features:

- Base URL support
- Access & refresh token handling
- Automatic retry on `401`
- Silent token refresh
- Redirect to login on refresh failure
- External API support (no auth, no base URL)

### Example:

```ts
apiFetch<User>({
  endpoint: "/user/profile",
});

apiFetch<Data>({
  url: "https://external.api.com/data",
  auth: false,
});
```

---

## Data Fetching (React Query)

- Server state handled by **TanStack Query**
- Global caching & retry rules
- Integrated with Error Boundaries

### Example:

```ts
useQuery({
  queryKey: ["user-profile"],
  queryFn: getUserProfile,
});
```

---

## Error Handling Strategy

### Layers:

| Layer           | Handles                      |
| --------------- | ---------------------------- |
| `apiFetch`      | Network, auth, server errors |
| React Query     | Server state errors          |
| ErrorBoundary   | Client render & async errors |
| `app/error.tsx` | Server component errors      |

### Global Error Boundary

- Catches React Query errors
- Displays user-friendly fallback UI
- Ready for Sentry / monitoring integration

---

## Git Hooks (Husky)

### Pre-commit checks:

- ESLint (`--fix`)
- Prettier formatting
- Runs only on staged files

### Files:

```
.husky/pre-commit
.lintstagedrc.json
```

---

## Getting Started

### Install dependencies

```bash
pnpm install
```

### Run development server

```bash
pnpm dev
```

### Lint the project

```bash
pnpm lint
```

---

## Scripts

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint src --fix",
  "prepare": "husky install"
}
```

---

## Best Practices Followed

- Server Components by default
- Client Components only where required
- Centralized API logic
- Typed services & hooks
- No prop drilling
- No global mutable state
- Commercial-grade error handling
- Scalable folder structure

---

## Security Notes

- Token refresh handled silently
- No user sees raw `401` errors
- Ready for migration to httpOnly cookies
- SSR-safe architecture

---

## Future Enhancements

- Authentication pages
- Protected routes
- Optimistic UI updates
- Offline support
- API versioning
- Monitoring (Sentry)
- CI/CD pipelines
