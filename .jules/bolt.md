# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-23 - Static String Caching in Next.js API Routes
**Learning:** Next.js API route modules persist in memory between requests in production. Dynamically generating large static template literals (like system prompts) from constant arrays on every request wastes CPU cycles.
**Action:** Always pre-compute and cache derived static strings from constants at the module scope level instead of inside the request handler function.
