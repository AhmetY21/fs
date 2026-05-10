# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.
## 2024-05-10 - Static Prompt Caching in API Routes
**Learning:** Dynamically generating complex strings (like AI system prompts) inside Next.js API route handlers using `.map` and `.join` on static data structures causes redundant computation on every request.
**Action:** Extract static data mappings and complex string generation out of request handler functions and into module-level constants to cache results.
