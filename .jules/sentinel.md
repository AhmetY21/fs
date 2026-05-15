## 2024-05-15 - Rate Limit IP Spoofing Bypass
**Vulnerability:** The rate limiter extracted the first IP address from the `x-forwarded-for` header, allowing attackers to spoof their IP by prepending a fake IP to the header, bypassing the rate limit entirely.
**Learning:** The leftmost IP in an `x-forwarded-for` chain is untrusted and can be manipulated by the client. Only the rightmost IP (appended by the last trusted proxy) or the direct request IP should be used for security mechanisms.
**Prevention:** Always prioritize `request.ip`, `x-real-ip`, or the rightmost IP (`.pop()`) in the `x-forwarded-for` chain when determining client IP for rate limiting or security controls.
