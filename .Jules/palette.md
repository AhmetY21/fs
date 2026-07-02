## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-02-14 - [Accessible Clipboard Feedback]
**Learning:** Copy to clipboard buttons without visual feedback leave users unsure if the action succeeded. Furthermore, simply changing the text visually isn't enough; screen readers need to know the state changed.
**Action:** Always provide a temporary visual success state (e.g., "Copied!") and add `aria-live="polite"` to the button so screen readers announce the text change.
