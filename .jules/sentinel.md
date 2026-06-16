## 2024-05-20 - Rate Limiting IP Spoofing
**Vulnerability:** The rate limiter uses the leftmost IP in the `X-Forwarded-For` header (`split(',')[0]`) to identify clients, which can be easily spoofed by an attacker to bypass rate limiting completely.
**Learning:** Next.js `X-Forwarded-For` chains include user-supplied IPs at the beginning. Using the leftmost IP trusts untrusted input.
**Prevention:** Prioritize `request.ip` or `X-Real-IP`. If using `X-Forwarded-For`, evaluate the proxy chain from right-to-left to find the first non-private (public) IP address.
