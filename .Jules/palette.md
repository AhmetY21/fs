## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-02-14 - [Accessible Temporary State Feedback]
**Learning:** When a button temporarily changes text to indicate success (like "Copied!"), the change is purely visual and missed by screen readers if they aren't actively focused on the text content.
**Action:** Add `aria-live="polite"` to buttons that temporarily change their text content to ensure the state change (e.g., success feedback) is actively announced to assistive technologies.
