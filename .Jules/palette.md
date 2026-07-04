## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-10-24 - [Accessible Temporary Feedback]
**Learning:** Temporary visual states (like changing 'Copy' to 'Copied!') are invisible to screen readers unless specifically announced.
**Action:** Always add `aria-live="polite"` to buttons or containers where temporary success/feedback text appears, ensuring screen readers announce the state change without disrupting the user.
