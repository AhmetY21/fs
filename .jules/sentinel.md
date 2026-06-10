## 2024-05-23 - Rate Limit IP Spoofing
**Vulnerability:** The rate limiting logic was using the leftmost IP from the `X-Forwarded-For` header `split(',')[0]`, which can easily be spoofed by an attacker injecting their own IP at the start of the header, bypassing the rate limit entirely.
**Learning:** `X-Forwarded-For` is a comma-separated list where the leftmost IP is user-provided and untrusted, while proxies append to the right. Taking the leftmost IP blindly allows trivial rate limit bypassing.
**Prevention:** Prioritize `request.ip` or `x-real-ip` when available. When parsing `X-Forwarded-For`, iterate from right-to-left to find the first non-private (public) IP, representing the true client IP communicating with the outermost trusted proxy.
