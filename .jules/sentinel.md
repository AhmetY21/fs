## 2025-02-18 - X-Forwarded-For IP Spoofing
**Vulnerability:** Rate limiting bypass via spoofed `X-Forwarded-For` headers.
**Learning:** Extracting the leftmost IP (`split(',')[0]`) from `X-Forwarded-For` is insecure because it is controlled by the client and trivially spoofed. The rightmost IPs are added by trusted proxies.
**Prevention:** Evaluate the `X-Forwarded-For` chain from right-to-left to find the first non-private (public) IP, or use `request.ip`/`x-real-ip` when available from a trusted load balancer.
