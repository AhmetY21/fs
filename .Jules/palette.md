## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2024-05-24 - Interactive Feedback and A11y Pattern
**Learning:** Custom UI components in this app (like error banners and clipboard actions) often lack native state feedback and accessibility attributes, leaving users uncertain of success and screen readers without context.
**Action:** Pair asynchronous clipboard operations with temporary visual state changes (e.g., 'Copied!') and ensure all custom icon-only buttons include descriptive `aria-label`s.
