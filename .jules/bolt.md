# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - Cache AI system prompt string generation in API route
**Learning:** Next.js API routes can benefit from caching statically generated strings at the module level. Dynamically generating strings using `.map` and `.join` on large data structures inside the request handler adds unnecessary CPU overhead and latency to every request.
**Action:** Extract dynamic string generation for static data structures out of the request handler and into module-level constants to pre-compute them once at module load time.
