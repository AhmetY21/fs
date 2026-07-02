# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2023-10-27 - Module-level Pre-computation
**Learning:** Large constant structures built inside Next.js API route handlers using map() and join() consume redundant CPU cycles per request. Since the Node.js process persists between API route invocations, static structures should be computed once at the module scope.
**Action:** Pre-compute derived static strings and arrays at the module level rather than inside API route handler functions.
