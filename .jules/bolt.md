# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - Pre-computing Static Data in Next.js API Routes
**Learning:** In Next.js serverless/API routes, static strings derived from configurations (like mapping large arrays of rules) can be pre-computed at the module scope rather than inside the request handler. Module-level variables persist across API route invocations, saving CPU cycles and reducing latency per request.
**Action:** Always pre-compute static derived strings outside of request handlers when they don't depend on request-specific data.
