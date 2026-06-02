# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-10-24 - Cache AI System Prompts in API Routes
**Learning:** Next.js API routes unnecessarily rebuild complex system prompts on every request if using `.map` and `.join` on static arrays within the request handler. This adds CPU overhead to hot paths.
**Action:** Extract these expensive string-building operations into module-level constants so they are evaluated once at startup, preventing redundant computation.
