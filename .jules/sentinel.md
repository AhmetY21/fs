## 2024-05-11 - IP Spoofing Bypass in Rate Limiter
**Vulnerability:** Rate limiting implementation relied on the first IP address provided in the `X-Forwarded-For` header, which can be easily spoofed by an attacker sending requests with custom headers.
**Learning:** The leftmost IP in `X-Forwarded-For` is client-provided and untrusted. Only the rightmost IP appended by the trusted proxy or `request.ip`/`X-Real-IP` should be used for security mechanisms.
**Prevention:** Prioritize `request.ip` or `x-real-ip`, and fallback to popping the last IP from the `X-Forwarded-For` array (`split(',').pop()`) instead of taking the first element.
