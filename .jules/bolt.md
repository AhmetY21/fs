# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - Caching Static AI System Prompts
**Learning:** Next.js API routes unnecessarily recompute static strings using `.map` and `.join` on static data structures (like rules libraries) if placed inside the request handler or functions called by it. This creates redundant CPU overhead on every request.
**Action:** Extract generation of complex strings from static data into module-level constants to cache the result.
