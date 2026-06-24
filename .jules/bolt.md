# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-19 - API Route Optimization
**Learning:** In Next.js API routes, mapping large static arrays and generating large template strings inside request handlers wastes CPU cycles on every request. Module-level variables persist across API route invocations in the Node.js environment.
**Action:** Pre-compute and cache derived static strings at the module scope level rather than inside the request handler function.
