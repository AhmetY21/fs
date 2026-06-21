## 2024-06-21 - Fix IP Spoofing in Rate Limiter
**Vulnerability:** The rate limiter extracted the client IP from the leftmost value of the `X-Forwarded-For` header (`split(',')[0]`), allowing attackers to spoof their IP by sending a custom header and bypassing rate limits.
**Learning:** The leftmost IP in an `X-Forwarded-For` chain is easily controlled by the client. Using it directly for security controls makes the system vulnerable to spoofing.
**Prevention:** Always prioritize `request.ip` or `X-Real-IP`, and when falling back to `X-Forwarded-For`, evaluate the chain from right-to-left to find the first non-private (public) IP.
