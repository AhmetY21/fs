## 2024-05-19 - Fix IP spoofing vulnerability in rate limiting
**Vulnerability:** The rate limiter extracted the leftmost IP from the `X-Forwarded-For` header, which can be easily spoofed by attackers to bypass rate limiting.
**Learning:** The leftmost IP is client-provided and untrusted. Proxies append IPs to the right, meaning the rightmost IP is the most trustworthy proxy-added IP.
**Prevention:** Always prioritize `request.ip`, `x-real-ip`, or the rightmost IP in the `X-Forwarded-For` chain (`.pop()`) when identifying clients for security mechanisms.
