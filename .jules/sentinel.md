## 2024-05-18 - Rate Limit Bypass via X-Forwarded-For IP Spoofing
**Vulnerability:** The rate limiter extracted the client IP from the leftmost position of the `X-Forwarded-For` header (`split(',')[0]`), which allows attackers to easily bypass rate limits by injecting a fake IP.
**Learning:** The leftmost IP is the original client IP as reported by the first proxy, but it is untrusted user input. Using it for security mechanisms like rate limiting creates a trivial bypass vulnerability.
**Prevention:** Evaluate the `X-Forwarded-For` chain from right-to-left to find the first non-private (public) IP, as proxies append to the right. Alternatively, rely on trusted proxy headers or `request.ip`.
