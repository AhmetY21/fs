## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-02-14 - [Temporary Visual Feedback Accessibility]
**Learning:** When a button's text changes temporarily to provide success feedback (like "Copied!"), screen readers may miss the update if the element isn't marked as a live region.
**Action:** Always add `aria-live="polite"` to buttons that provide temporary text-based visual feedback to ensure the state change is announced to assistive technologies.
