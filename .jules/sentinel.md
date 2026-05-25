## 2025-05-25 - Prevent Rate Limit Bypass via X-Forwarded-For Spoofing
**Vulnerability:** The application was extracting the rate limiting IP using `.split(',')[0]` on the `X-Forwarded-For` header. The leftmost IP is trivially spoofed by attackers, allowing them to bypass the rate limit.
**Learning:** In Next.js API routes, extracting client IPs from `X-Forwarded-For` must prioritize `request.ip`, `x-real-ip`, or evaluating the `X-Forwarded-For` chain from right-to-left to find the first non-private IP to avoid spoofed leftmost IPs.
**Prevention:** Always extract the rightmost non-private IP from the `X-Forwarded-For` chain when building security mechanisms like rate limiters that depend on IP identification.
