## 2024-06-04 - Rate Limiting IP Spoofing
**Vulnerability:** The rate limiter extracted client IPs using `split(',')[0]` on the `X-Forwarded-For` header. An attacker could spoof the leftmost IP to bypass rate limits since proxies append the real IP to the right.
**Learning:** Relying on the leftmost IP in `X-Forwarded-For` is insecure because it is user-controlled.
**Prevention:** Prioritize `x-real-ip`. If evaluating `X-Forwarded-For`, process it from right-to-left to find the first non-private IP.
