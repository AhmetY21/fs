## 2024-05-24 - Rate Limit Bypass via X-Forwarded-For Spoofing
**Vulnerability:** The rate limiter in the Next.js API route was extracting the leftmost IP address from the `X-Forwarded-For` header (`.split(',')[0]`).
**Learning:** Attackers can easily bypass IP-based rate limiting by spoofing the `X-Forwarded-For` header, adding dummy IPs to the left side of the chain.
**Prevention:** Prioritize `request.ip`, `x-real-ip`, or use the rightmost IP in the `X-Forwarded-For` chain (`.pop()`) which is appended by the last trusted proxy.
