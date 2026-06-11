# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - Prompt Caching in API Routes
**Learning:** Dynamically generating complex strings (like AI system prompts) using `.map` and `.join` on large static data structures within a Next.js API route request handler causes redundant computation and allocations on every request.
**Action:** Extract these operations into module-level constants to cache the result, preventing redundant computation during API route execution.
