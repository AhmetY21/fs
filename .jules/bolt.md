# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - API Route Module Caching
**Learning:** In Next.js API routes, dynamically generating complex strings (like AI system prompts) using array iterations (`.map`, `.join`) on static data structures inside request handlers causes redundant CPU overhead on every request.
**Action:** Extract static string generation and heavy data transformations into module-level constants. Node.js caches the module evaluation, ensuring the computation runs only once during the server lifecycle, drastically reducing request latency for static structures.
