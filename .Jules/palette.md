## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-05-09 - [Isolated Interaction Feedback]
**Learning:** Adding temporary interaction feedback (like a "Copied!" state) to large Next.js components causes full-page re-renders, and dynamic state changes are often missed by screen readers without proper ARIA attributes.
**Action:** Extract temporary interaction feedback logic into isolated Client Components to prevent large re-renders, and ensure dynamic state changes use descriptive `aria-label` updates alongside `aria-live="polite"` to proactively notify assistive technologies.
