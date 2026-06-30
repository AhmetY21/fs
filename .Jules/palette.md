## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-02-14 - [Accessible Temporary State Feedback]
**Learning:** When changing button text to provide temporary visual feedback (like "Copy" to "Copied!"), the state change may go unnoticed by screen readers, leaving users unaware of success.
**Action:** Always add `aria-live="polite"` to elements whose text changes temporarily, ensuring screen readers actively announce the new state to the user without interrupting their flow.
