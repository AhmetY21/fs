## 2024-05-24 - Fix X-Forwarded-For IP Spoofing
**Vulnerability:** The rate limiting logic extracted the client IP from the leftmost value of the `X-Forwarded-For` header, which can be easily spoofed by attackers to bypass rate limits.
**Learning:** Next.js API routes behind proxies need careful IP extraction. Leftmost IP is easily spoofed, and rightmost IP breaks behind multiple proxies.
**Prevention:** Prioritize `request.ip` or `x-real-ip`. If using `X-Forwarded-For`, evaluate the chain from right-to-left to find the first non-private (public) IP.
