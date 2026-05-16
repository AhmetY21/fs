
## 2024-05-16 - Prevent IP Spoofing via X-Forwarded-For
**Vulnerability:** The rate limiter relies on the leftmost IP in the `X-Forwarded-For` header.
**Learning:** The leftmost IP in `X-Forwarded-For` can be freely manipulated by attackers to bypass rate limiting. The true client IP from the load balancer is typically appended to the right (the last IP).
**Prevention:** Always prioritize `request.ip` or `x-real-ip`, and fallback to the last IP in the `X-Forwarded-For` chain by using `.split(',').pop()`.
