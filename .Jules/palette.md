## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-02-14 - [Interactive State Feedback]
**Learning:** Actions like "Copy to Clipboard" that lack visual feedback leave users unsure if the action succeeded. Furthermore, simply changing text (e.g., to "Copied!") is not announced to screen readers by default.
**Action:** Provide immediate, temporary visual feedback for interactive buttons and always include `aria-live="polite"` to ensure the state change is actively announced by screen readers.
