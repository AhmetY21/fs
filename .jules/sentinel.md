## 2024-07-04 - X-Forwarded-For Spoofing Vulnerability
**Vulnerability:** The rate limiting logic was using the leftmost IP address from the `X-Forwarded-For` header (`split(',')[0]`). This allows attackers to easily spoof their IP address by injecting a fake IP as the first entry, bypassing the rate limiting.
**Learning:** Always validate IP addresses from right-to-left in the `X-Forwarded-For` chain to find the first non-private (public) IP address, as the rightmost IPs are added by trusted proxies, while the leftmost IPs can be client-provided.
**Prevention:** Use a robust IP extraction method that checks for private/internal IP ranges, or rely on `request.ip` if provided by the framework.
