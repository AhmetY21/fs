## 2025-06-06 - Prevent X-Forwarded-For Spoofing
**Vulnerability:** Rate limiting bypassed because the left-most IP in the X-Forwarded-For header was trusted, allowing attackers to spoof client IP by prepending a fake one.
**Learning:** The left-most IP in X-Forwarded-For is untrusted and user-controlled. Extracting the first IP naively leaves the app vulnerable to trivial IP spoofing for rate limits.
**Prevention:** Traverse the X-Forwarded-For chain from right-to-left to find the first non-private (public) IP.
