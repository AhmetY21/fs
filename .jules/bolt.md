# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2024-05-26 - Precomputing Constants
**Learning:** Dynamically generating complex strings using `.map` and `.join` on static data structures inside a Next.js API route handler creates an unnecessary O(N) performance overhead on every request.
**Action:** Extract static string calculations into module-level constants to cache the result, avoiding redundant computation per request.
