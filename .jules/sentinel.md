## 2024-06-09 - Rate Limiter IP Spoofing Bypass
**Vulnerability:** The rate limiter blindly trusted the leftmost IP address in the `x-forwarded-for` header, which is user-controlled and easily spoofed to bypass rate limits.
**Learning:** Next.js `request.headers.get('x-forwarded-for')` can contain an arbitrary comma-separated list. The leftmost IP is the original client *according to the proxy*, but malicious users can spoof this by sending their own `x-forwarded-for` header.
**Prevention:** Prioritize `request.ip` or `x-real-ip`. If evaluating `x-forwarded-for`, parse right-to-left to find the first non-private IP, as the rightmost IPs are added by trusted infrastructure.
