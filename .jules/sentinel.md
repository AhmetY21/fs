## 2024-10-24 - Rate Limit Bypass via Spoofed X-Forwarded-For
**Vulnerability:** Rate limiting relied on the leftmost IP in the `X-Forwarded-For` header (`split(',')[0]`), which allows attackers to bypass rate limits by spoofing this header.
**Learning:** The leftmost IP in `X-Forwarded-For` is client-provided and untrusted. When behind proxies, the rightmost non-private IP is the actual client IP appended by the proxy.
**Prevention:** Evaluate the `X-Forwarded-For` chain from right-to-left to find the first non-private (public) IP.
