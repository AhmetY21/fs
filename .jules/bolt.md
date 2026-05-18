# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2026-05-18 - System Prompt Caching
**Learning:** In Next.js API routes, dynamically generating complex strings (like AI system prompts) using `.map` and `.join` on static data structures within the request handler causes redundant computation and memory allocation on every request.
**Action:** Extract static string generation operations into module-level constants to cache the result, avoiding repeated CPU work per API request.
