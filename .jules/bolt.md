# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - Module-level Caching for API Route Variables
**Learning:** In Next.js API routes, derived static data (like mapping large arrays or formatting system prompts) should be pre-computed at the module scope rather than inside the request handler. Node.js preserves module-level variables across request invocations, which avoids re-evaluating the same static data on every API call.
**Action:** Always extract and cache static string constructions or large data mapping logic to the module level outside of the route handler functions in Next.js.
