## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-06-06 - [Clipboard Feedback Pattern]
**Learning:** Action buttons like "Copy" that rely on system-level APIs (clipboard) leave users uncertain if the action succeeded without visual feedback.
**Action:** Always provide temporary, inline success feedback (e.g., changing text to "Copied!") using state and a timeout, and include `aria-live="polite"` so screen readers announce the success.
