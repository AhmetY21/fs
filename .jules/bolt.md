# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2025-02-18 - Prompt Caching for LLM Interactions
**Learning:** When building large, static context prompts for LLMs using computationally heavy array manipulations (e.g., mapping and joining extensive rule sets), it causes unnecessary main-thread blocking and allocation on every single API request.
**Action:** Always memoize/cache statically generated prompt templates at the module level. This turns O(n) array operations into O(1) cache lookups, improving API response time and reducing memory churn.
