## 2024-05-10 - IP Spoofing Rate Limit Bypass via X-Forwarded-For
**Vulnerability:** The rate limiting logic extracted the leftmost IP address from the `X-Forwarded-For` header `const ip = (request.headers.get('x-forwarded-for') ?? '127.0.0.1').split(',')[0].trim();`. This is unsafe because an attacker can spoof the leftmost IP address, bypassing rate limits.
**Learning:** The leftmost IP in `X-Forwarded-For` is controlled by the client and cannot be trusted. Reliable IP extraction must use `request.ip` or the rightmost IP in the `X-Forwarded-For` chain.
**Prevention:** Always use secure methods to extract client IPs such as `request.ip`, `x-real-ip`, or `forwardedFor.split(',').pop()` when evaluating rate limiting or IP-based security measures.
