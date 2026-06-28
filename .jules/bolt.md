# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - Module Scope Caching in Next.js API Routes
**Learning:** In Next.js API routes, derived static strings (such as mapping large arrays) should be pre-computed and cached at the module scope level rather than inside the request handler function. Module-level variables persist across API route invocations in the Node.js environment, saving CPU cycles per request.
**Action:** Always hoist expensive static computations out of the request path in API routes.
