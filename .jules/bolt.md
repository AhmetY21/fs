# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-05-08 - Caching Static String Generation
**Learning:** In Next.js/Node API routes, constructing large prompt strings via `map` and `join` on every request introduces unnecessary CPU overhead and garbage collection. Extracting static data mappings or complex string generation out of request handler functions and caching the result drastically speeds up execution.
**Action:** Always cache complex static string generation at the module level to prevent redundant computation across requests.
