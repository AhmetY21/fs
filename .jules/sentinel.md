## 2024-05-18 - Fix IP Spoofing in Rate Limiter
**Vulnerability:** The rate limiter extracted the leftmost IP from `X-Forwarded-For` headers, allowing attackers to freely spoof their IP address and bypass rate limiting.
**Learning:** The leftmost IP in the `X-Forwarded-For` chain is untrusted and can be manipulated by the client. Only the rightmost IP (appended by the closest trusted proxy) or `request.ip` should be used for security mechanisms.
**Prevention:** Always prioritize `request.ip`, `x-real-ip`, or the last IP in the `X-Forwarded-For` chain (e.g., using `.pop()`) for identifying clients in security contexts.
