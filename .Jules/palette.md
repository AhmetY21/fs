## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-02-14 - [Actionable Feedback for Clipboard Operations]
**Learning:** Users lack confidence when copying content without visual feedback, and icon-only dismiss buttons in error banners are opaque to screen readers.
**Action:** Always provide temporary visual confirmation (e.g., "✅ Copied!") after clipboard operations and ensure error banners have `role="alert"` with descriptive `aria-label`s on dismiss buttons.
