## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-05-15 - [Clipboard Action Feedback]
**Learning:** The AI redesign prompt copy action lacked visual confirmation. In this design system, clipboard actions must provide immediate, temporary visual feedback to prevent user uncertainty and redundant clicks.
**Action:** Implement a timed visual confirmation state (e.g., '✅ Copied!' for 2000ms) with `aria-live="polite"` for all clipboard interactions to ensure both visual and screen reader accessibility.
