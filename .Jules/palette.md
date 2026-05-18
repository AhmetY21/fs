## 2025-02-12 - [Accessible Severity Indicators]
**Learning:** Visual-only severity indicators (dots) in Feng Shui report were completely invisible to screen readers, hiding critical information.
**Action:** Always wrap visual rating/status indicators with `role="img"` and provide descriptive `aria-label` translating the visual count to meaningful text (e.g., "Critical (5/5)").

## 2025-02-13 - [Non-Blocking Validation]
**Learning:** Using `window.alert` for file validation disrupts the user flow and is inaccessible to some screen readers.
**Action:** Use inline, conditional rendering for error messages with `role="alert"` to provide immediate, accessible feedback without blocking the UI.

## 2025-05-18 - [Clipboard Action Feedback & Alert Roles]
**Learning:** Silent clipboard operations lack necessary interaction feedback, leading to uncertainty and duplicate clicks. Also, dynamic error banners without `role="alert"` are completely missed by screen readers.
**Action:** Always provide temporary visual/textual confirmation for clipboard actions, and ensure all dynamic error messages use `role="alert"` with accessible dismiss buttons.
