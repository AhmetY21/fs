## 2024-06-03 - IP Spoofing via X-Forwarded-For
**Vulnerability:** Rate limiting relied on the first IP in the `X-Forwarded-For` header (`split(',')[0]`), which is client-controlled and easily spoofed.
**Learning:** The leftmost IP in `X-Forwarded-For` can be set by the client. To find the true client IP when behind multiple proxies, the header should be evaluated from right-to-left to find the first non-private IP.
**Prevention:** Always parse `X-Forwarded-For` from right-to-left and validate against private IP ranges, or use trusted headers provided by the infrastructure (e.g., `request.ip` or `x-real-ip` if available).
