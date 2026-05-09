# Bolt's Journal

## 2025-02-18 - Font Optimization
**Learning:** Next.js `next/font` provides a significant performance boost by self-hosting Google Fonts and handling loading strategies automatically. It replaces the need for manual `<link>` tags and CSS `@import`.
**Action:** Always prefer `next/font` over external font services in Next.js projects. Ensure global CSS variables are updated to use the variables provided by the font loader.

## 2024-05-10 - Cache System Prompt Building
**Learning:** Generating the system prompt for the Gemini AI by re-mapping the entire `FENG_SHUI_RULES` array and `FIVE_ELEMENTS` object into strings on every API request is computationally redundant because the rule data is static.
**Action:** Extract the static data mappings or complex string generation out of request handler functions and into module-level constants to cache results and prevent redundant computation across requests.
