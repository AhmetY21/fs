# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-10-24 - API Route String Caching
**Learning:** In Next.js API routes, dynamically generating large strings (like mapping 400+ Feng Shui rules into a prompt) on every request causes unnecessary CPU overhead. Module-level variables persist across invocations in the Node.js environment.
**Action:** Pre-compute and cache derived static strings (e.g., system prompts) at the module scope level rather than inside the request handler function to save CPU cycles per request.
