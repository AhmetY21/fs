## 2024-05-14 - Prevent IP Spoofing in Rate Limiter
**Vulnerability:** The rate limiter extracted the client IP address from the leftmost value of the `X-Forwarded-For` header. Malicious clients can freely forge this header to bypass rate limits.
**Learning:** Next.js proxies append client IPs to the `X-Forwarded-For` chain. Extracting the first value trusts potentially attacker-controlled data.
**Prevention:** Always use `request.ip`, `X-Real-IP`, or the rightmost IP in the `X-Forwarded-For` chain (which is set by the nearest trusted proxy) for security controls like rate limiting.
