## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-02-14 - [Accessible Temporary Success States]
**Learning:** When updating button text to provide temporary visual feedback (e.g., changing 'Copy' to a 'Copied!' success state), screen readers may miss the change without active notification.
**Action:** Add `aria-live="polite"` to elements containing temporary success state text to ensure the state change is actively announced by screen readers without interrupting the user.
