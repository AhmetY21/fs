## 2024-06-18 - X-Forwarded-For IP Spoofing Vulnerability
**Vulnerability:** The rate limiter extracted the client IP using the leftmost value from the `X-Forwarded-For` header (`split(',')[0]`). This allows trivial rate limit bypass via IP spoofing because attackers can prepend fake IP addresses to this header.
**Learning:** The leftmost IP in `X-Forwarded-For` is user-controlled and untrustworthy. Only the rightmost IPs added by trusted proxies should be used, or ideally a platform-provided `request.ip` / `x-real-ip`.
**Prevention:** Always evaluate `X-Forwarded-For` chains from right-to-left, skipping known private/internal network proxy IPs to find the true public client IP, or rely on trusted `x-real-ip` / `request.ip` headers set by the infrastructure.
