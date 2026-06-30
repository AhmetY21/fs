## 2024-05-28 - X-Forwarded-For IP Spoofing
**Vulnerability:** Rate limiting relied on the leftmost IP in `X-Forwarded-For`, which is easily spoofed by attackers to bypass limits.
**Learning:** Next.js API routes need robust IP extraction. Relying solely on `split(',')[0]` allows clients to forge their IP.
**Prevention:** Prioritize `request.ip` or `x-real-ip`. If using `X-Forwarded-For`, evaluate the chain from right-to-left to find the first non-private (public) IP.
