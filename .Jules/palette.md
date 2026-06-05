## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-02-14 - [Accessible Clipboard Feedback]
**Learning:** Copy buttons that don't provide explicit state changes fail to notify users with visual impairments or those relying on screen readers that the action was successful.
**Action:** Always provide explicit visual feedback (like 'Copied!') and use `aria-live="polite"` on the button or an assertive alert when actions like copying to clipboard succeed.
