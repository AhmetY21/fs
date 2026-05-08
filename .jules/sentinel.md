## 2024-05-08 - IP Spoofing in Rate Limiter

**Vulnerability:** The rate limiter extracted the first (leftmost) IP from the `X-Forwarded-For` header. This allows attackers to easily bypass rate limits by spoofing the first IP address in the header.
**Learning:** The leftmost IP in `X-Forwarded-For` is client-provided and completely untrustworthy. Only the rightmost IP (appended by the last trusted proxy) or specific headers like `X-Real-IP` or the request object's native IP should be used for security mechanisms.
**Prevention:** Always extract the last IP in the `X-Forwarded-For` chain, or prioritize `request.ip` or `x-real-ip` when identifying clients for rate limiting or other security checks.
