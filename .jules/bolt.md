# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-05-11 - Dynamic string generation
**Learning:** Next.js API routes may repeatedly generate string interpolations mapping large arrays within the request handler (e.g., dynamically generating AI system prompts using `.map` and `.join` on static rules). This wastes CPU cycles on every API call.
**Action:** Extract these array mappings and complex string concatenations into module-level constants to cache the result, preventing redundant computation across requests.
