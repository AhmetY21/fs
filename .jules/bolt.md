# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - Pre-computing static strings in Next.js API Routes
**Learning:** In Next.js API routes, derived static strings like mapped arrays should be pre-computed at the module scope rather than inside the request handler. This avoids re-calculating them on every API request, saving CPU cycles, because module-level variables persist across API route invocations in the Node.js environment.
**Action:** Always extract static derived state (like `.map().join()`) outside of API route handlers or exported functions to prevent unnecessary computation.
