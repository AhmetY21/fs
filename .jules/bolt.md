# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-03-08 - Module-level Caching for Next.js API Routes
**Learning:** Next.js API routes re-run the request handler function on every invocation. Computing large static strings (like mapping the extensive `FENG_SHUI_RULES` array into a prompt) inside the handler unnecessarily consumes CPU cycles.
**Action:** Always pre-compute and cache derived static strings at the module scope level rather than inside the request handler function. Module-level variables persist across API route invocations in the Node.js environment, saving CPU cycles per request.
