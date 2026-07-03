## 2024-05-24 - Rate Limit Bypass via IP Spoofing
**Vulnerability:** The API rate limiter extracted the client IP using `split(',')[0]` on the `X-Forwarded-For` header, allowing attackers to spoof their IP and bypass rate limits by supplying a fabricated leftmost IP.
**Learning:** The leftmost IP in `X-Forwarded-For` is controlled by the client and cannot be trusted. Proxies append IPs to the right, meaning the right-most public IP is the true origin verified by the infrastructure.
**Prevention:** Prioritize `request.ip` or `X-Real-IP` provided by the infrastructure. If `X-Forwarded-For` must be used, evaluate the chain from right-to-left to find the first non-private IP.
