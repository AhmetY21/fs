# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-19 - Pre-computing static strings in Next.js API Routes
**Learning:** In Next.js API routes, derived strings and mappings (like mapping large arrays to text) that do not depend on the request should be pre-computed at the module scope rather than inside the request handler. Module-level variables persist across API route invocations in the Node.js environment, saving CPU cycles per request.
**Action:** Always look for static computations and array mappings inside API request handlers and move them to module-level cache variables.
