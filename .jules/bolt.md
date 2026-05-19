# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-23 - API System Prompt Caching
**Learning:** Next.js API routes may execute dynamically generated functions on every request. Generating large strings using array maps and joins on static data structures (like prompt templates) inside the request handler is a performance bottleneck.
**Action:** Extract these operations into module-level constants or lazily-initialized variables so the computation is cached and reused across multiple requests.
