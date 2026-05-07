
## 2024-05-08 - Rate Limit Bypass via IP Spoofing
**Vulnerability:** The rate limiter extracted the leftmost IP from the `X-Forwarded-For` header, which can be easily spoofed by attackers to bypass rate limits.
**Learning:** The first IP in `X-Forwarded-For` is controlled by the client. Only the rightmost IP (appended by the last trusted proxy) is reliable for identifying the client.
**Prevention:** Always use `request.ip`, `X-Real-IP`, or extract the last IP in the `X-Forwarded-For` chain (e.g., `split(',').pop()`) to prevent IP spoofing bypasses.
