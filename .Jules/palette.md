## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2024-05-11 - Screen Reader Noise from Emojis and Missing Button Labels
**Learning:** Decorative emojis like "⚠️" and "☯" and symbols like "✕" used as icons inside buttons or error banners cause screen readers to announce confusing literal text (e.g., "warning sign", "yin yang", "times") unless explicitly hidden. Additionally, icon-only buttons like the dismiss error cross need explicit `aria-label`s to be actionable for visually impaired users.
**Action:** Always wrap decorative emojis/symbols in `<span aria-hidden="true">` when used near readable text, and always provide `aria-label` for icon-only buttons to convey their actual function instead of relying on visual iconography.
