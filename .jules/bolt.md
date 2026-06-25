# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-24 - API Route Module Scope Caching
**Learning:** Next.js API route handlers execute on every request, but variables declared at the module scope persist across invocations in the Node.js environment. Generating large static strings (like complex prompts mapping large arrays) inside the handler needlessly wastes CPU cycles on every request.
**Action:** Always pre-compute and cache derived static strings at the module scope level rather than inside the request handler function to minimize per-request overhead.
