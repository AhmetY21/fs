## 2024-06-28 - Secure IP Extraction for Rate Limiting
**Vulnerability:** IP Spoofing / Rate Limiting Bypass
**Learning:** Using the leftmost IP from `X-Forwarded-For` for rate limiting is insecure as it can be easily spoofed by a client adding their own `X-Forwarded-For` header. The rightmost IP is also problematic behind multiple proxies.
**Prevention:** Prioritize `request.ip` or `X-Real-IP`. If using `X-Forwarded-For`, evaluate the chain from right-to-left to find the first non-private (public) IP.
