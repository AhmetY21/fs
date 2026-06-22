# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2026-06-22 - Static System Prompt Caching
**Learning:** In Next.js API routes, dynamically building large string templates and mapping over large arrays (like hundreds of rules) inside the request handler function wastes CPU cycles.
**Action:** Always pre-compute and cache derived static strings at the module scope level rather than inside the request handler function. Module-level variables persist across API route invocations in the Node.js environment.
