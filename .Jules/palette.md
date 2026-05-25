## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-05-25 - [Consistent Error Announcements]
**Learning:** While inline form errors used `role="alert"`, the global error banner in the main page lacked it, causing critical API and analysis failures to be missed by screen readers. The dismiss button was also missing an accessible name.
**Action:** Always apply `role="alert"` to dynamic global error containers and provide an `aria-label` to icon-only dismiss buttons to ensure errors are immediately communicated and easily dismissible.
