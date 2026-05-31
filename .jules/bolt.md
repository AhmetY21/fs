# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - Cache AI Prompts
**Learning:** In Next.js API routes, generating complex string template prompts dynamically on every request from static data structures is a performance anti-pattern.
**Action:** Extract prompt generation logic into module-level constants to cache the result across API requests.
