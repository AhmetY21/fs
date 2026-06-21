# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.
## 2024-05-24 - Cache Derived Strings at Module Scope
**Learning:** In Next.js API routes, computing large string representations of static arrays inside request handlers causes redundant CPU cycles per request because the same work is repeated. Module-level variables persist across API route invocations in the Node.js environment.
**Action:** Pre-compute and cache derived static strings (e.g., mapping large arrays like FENG_SHUI_RULES) at the module scope level rather than inside the request handler function.
