# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - Module-level Pre-computation
**Learning:** In Node.js serverless functions (like Next.js API routes), computing static string derivations inside the request handler runs redundantly on every request.
**Action:** Pre-compute and cache derived static strings at the module scope so they are evaluated once at startup, saving CPU cycles per request.
