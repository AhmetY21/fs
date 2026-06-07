## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.
## 2025-06-07 - [Invisible Clipboard Feedback]
**Learning:** Actions that write to the clipboard are entirely invisible by default. Without a visual and auditory response, users are left uncertain if their action succeeded, causing frustration or repeated clicks.
**Action:** Always provide immediate, temporary text feedback (e.g., '✅ Copied!') on copy buttons, and add `aria-live="polite"` to ensure screen readers announce the success state.
