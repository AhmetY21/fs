# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.
## 2024-05-09 - Cache Expensive Static Prompts
**Learning:** In Next.js API routes, extracting large dynamic string generations that don't depend on request parameters to module-level scope provides massive performance benefits and speeds up API responses, minimizing unnecessary repeated allocations per API request.
**Action:** Extract static prompt components to module scope and simply return the pre-computed string in the request handler instead of constructing strings every time the prompt is fetched.
