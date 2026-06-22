## 2024-06-22 - X-Forwarded-For IP Spoofing
**Vulnerability:** The rate limiter extracted the client IP from the leftmost value of `X-Forwarded-For`, which can be easily spoofed by attackers to bypass rate limits.
**Learning:** In Next.js App Router, `request.ip` or `x-real-ip` should be preferred. If falling back to `X-Forwarded-For`, the IP chain must be evaluated from right to left, selecting the first non-private IP to identify the true client behind trusted proxies.
**Prevention:** Always prioritize trusted proxy headers or robust right-to-left parsing of `X-Forwarded-For` instead of blindly trusting the first entry.
