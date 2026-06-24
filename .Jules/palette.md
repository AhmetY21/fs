## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-02-24 - [Accessible Temporary Success States]
**Learning:** Changing button text for temporary visual feedback (e.g., "Copied!") is often missed by screen readers because the text update isn't announced.
**Action:** Always add `aria-live="polite"` to elements where text changes to provide temporary status updates, ensuring the new state is actively announced by screen readers.
