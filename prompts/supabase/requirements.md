Title: Supabase Email/Password Authentication for Next.js App Router

Overview
- Implement email/password authentication in a Next.js (App Router) project using Supabase.
- Provide a login/sign-up page, a protected/private page, and session management using middleware.
- Ensure unauthenticated users are redirected to the login page when accessing protected routes.

Scope
- App Router (src/app) based implementation only.
- Email/password auth flow via Supabase (no OAuth in this scope).
- Minimal but accessible UI using Tailwind classes (styling can be basic).

Tech Stack & Libraries
- Next.js 15 (App Router)
- React 19
- @supabase/ssr >= 0.6
- @supabase/supabase-js v2
- TypeScript
- Tailwind CSS (for simple styling)

Environment Configuration
- Required env variables (public):
  - NEXT_PUBLIC_SUPABASE_URL
  - NEXT_PUBLIC_SUPABASE_ANON_KEY
- These must be available both on the server and the client.
- In development, use a .env.local file and restart the dev server after changes.

Routing & Pages
1. /login (Public)
   - Displays a single form with fields:
     - Email (type=email, required)
     - Password (type=password, required)
   - Two submit actions using React Server Actions:
     - Log in: Attempts supabase.auth.signInWithPassword({ email, password })
     - Sign up: Attempts supabase.auth.signUp({ email, password })
   - On success:
     - Log in redirects to /private
     - Sign up redirects to / (or a suitable post-signup location; homepage is acceptable)
   - While a submission is pending, the corresponding button is disabled and shows a waiting state.

2. /private (Protected)
   - Server component that checks the authenticated user via supabase.auth.getUser() using the server client.
   - If user is not authenticated, redirects to /login.
   - If authenticated, renders a simple greeting (e.g., Hello {email}).

3. Other routes
   - No changes required, but authenticated session should be available server-side and client-side where used.

Authentication & Session Management
- Use @supabase/ssr helpers for both server and browser contexts.
- Server helper (utils):
  - createServerSupabase():
    - Uses createServerClient(url, anonKey, { cookies: { getAll() { ... } } })
    - Reads cookies from next/headers cookies() on the server.
- Browser helper (utils):
  - createBrowserSupabase():
    - Uses createBrowserClient(url, anonKey) for client-side usage, if needed.

Middleware Requirements
- File: middleware.ts (app root) calling a shared function under src/utils/supabase/middleware.ts.
- Behavior:
  - Instantiate a server client with createServerClient using custom cookies adapter that implements:
    - getAll(): returns all cookies from the incoming request plus any set on the response, preferring response values.
    - setAll(cookies): writes cookies to the NextResponse to persist session updates.
  - Call supabase.auth.getUser() to refresh session if needed; do not block the request on failures.
  - Fail open if required env vars are missing (log a console error and continue with NextResponse.next()).
  - Matcher excludes Next.js internals and static assets (e.g., _next/static, _next/image, favicon, and common image extensions) so middleware runs on app routes only.

Access Control
- The /private page performs a server-side check and redirects unauthenticated users to /login.
- Middleware is responsible for keeping Supabase auth cookies fresh but does not itself enforce route-based redirects.

UI/UX Requirements
- The /login page:
  - Labels associated to inputs for accessibility.
  - Email input uses correct type and the required attribute.
  - Password input uses type=password and the required attribute.
  - Two distinct submit buttons ("Log in" and "Sign up").
  - Buttons have a disabled state while the form is pending (use useFormStatus in a client component button).
  - Basic Tailwind classes for spacing and readability; dark mode-friendly class usage is acceptable.
- The /private page displays at least the signed-in user email.

Error Handling
- Authentication errors (invalid email/password, sign-up failure) should not redirect; user stays on the login page.
- Basic error reporting can be deferred; minimum acceptable behavior is to avoid redirecting on failure and optionally log on the server.
- Middleware logs failures to refresh user (e.g., console.warn) but must not throw.

Security & Cookies
- Use Supabase SSR cookie helpers; do not manually parse/serialize tokens.
- In production, cookies set by Supabase should be secure; respect defaults from the SDK.
- Do not leak secrets to the client; only public URL and anon key are used client-side.

Non-Functional Requirements
- Type-safe code with TypeScript.
- Keep the implementation minimal and readable.
- Ensure the code builds and runs with Node.js compatible with Next.js 15.

Acceptance Criteria
- AC1: Visiting /private when not authenticated triggers a redirect to /login.
- AC2: Submitting valid credentials via Log in on /login authenticates and redirects to /private.
- AC3: Submitting a valid email/password via Sign up on /login creates a user and redirects to / (or designated route).
- AC4: When a login/sign-up action is pending, the corresponding button is disabled and shows a pending label.
- AC5: Middleware runs on app routes, updates/refreshes Supabase session cookies (via getUser), and does not interfere with static assets.
- AC6: Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY does not crash middleware; a warning is logged and the request proceeds.
- AC7: The /private page renders the user email when authenticated.

Out of Scope (for now)
- OAuth providers (Google, GitHub, etc.).
- Password reset, email verification flows, profile management.
- Full client-side auth state management beyond the necessities for the described pages.
