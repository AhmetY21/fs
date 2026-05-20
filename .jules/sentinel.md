## 2024-05-20 - Fix IP Spoofing in Rate Limiting
**Vulnerability:** The rate limiter extracted the client IP from the leftmost value of the `x-forwarded-for` header (`split(',')[0]`), which can be easily spoofed by attackers to bypass rate limits.
**Learning:** Always extract the client IP securely by prioritizing `request.ip`, `x-real-ip`, or the rightmost value of the `x-forwarded-for` header.
**Prevention:** Use `request.ip ?? request.headers.get('x-real-ip') ?? (request.headers.get('x-forwarded-for') ?? '127.0.0.1').split(',').pop().trim()` instead.
