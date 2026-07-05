# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - API Route Memory Optimization
**Learning:** In Next.js API routes, mapping large static arrays inside the request handler function consumes unnecessary CPU cycles per request. Module-level variables persist across API route invocations in the Node.js environment, meaning static derived data can be pre-computed once.
**Action:** Always pre-compute and cache derived static strings (like mapped configurations or rule lists) at the module scope level instead of generating them repeatedly inside the route handler.
