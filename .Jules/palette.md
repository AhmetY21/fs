## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-05-14 - [Interactive Action Feedback & Alert Accessibility]
**Learning:** Users lack confidence when clipboard actions have no visual confirmation (e.g., "Copied!"), and icon-only close buttons on transient errors are entirely inaccessible to screen readers without proper aria-labels and roles.
**Action:** Always provide temporary visual feedback (e.g., text change or toast) for system actions like copying text, and ensure dynamic error messages use `role="alert"` with descriptive `aria-label`s for icon-only dismiss buttons.
