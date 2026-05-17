## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-05-17 - [Accessible Error Announcements]
**Learning:** Error banners that dynamically appear in the DOM are not automatically announced by screen readers, and icon-only close buttons (like "✕") are read literally, which is confusing for accessibility.
**Action:** Always add `role="alert"` to dynamic error containers and provide an `aria-label="Dismiss error"` to icon-only close buttons.
