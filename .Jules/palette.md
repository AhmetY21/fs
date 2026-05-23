## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-02-14 - [Accessible Progress Steps & Icon Buttons]
**Learning:** Visual-only progress steps lack context for screen readers, and icon-only dismiss buttons read as confusing symbols (like "multiplication X").
**Action:** Always use `aria-current="step"` on active steps, hide visual dividers with `aria-hidden="true"`, and provide `aria-label` for icon-only buttons.
