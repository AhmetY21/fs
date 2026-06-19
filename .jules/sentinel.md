## 2024-06-19 - IP Spoofing in Rate Limiter
**Vulnerability:** The rate limiter extracted the client IP using `split(',')[0]` from the `X-Forwarded-For` header, allowing attackers to bypass rate limiting by spoofing the leftmost IP.
**Learning:** The leftmost IP in `X-Forwarded-For` is unverified and easily forged by clients.
**Prevention:** Evaluate the `X-Forwarded-For` chain from right-to-left to find the first non-private (public) IP, or use a trusted proxy's `x-real-ip`.
