# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - Module Scope Caching in Next.js
**Learning:** In Next.js API routes, derived static strings from large arrays should be pre-computed at the module scope level rather than inside request handler functions to save CPU cycles per request, as module-level variables persist across API route invocations in the Node.js environment.
**Action:** Always extract static mapping, string concatenations, and large derivations out of route handlers and into module-level constants.
