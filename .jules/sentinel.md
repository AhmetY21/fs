
## 2024-05-23 - Rate Limit Bypass via IP Spoofing
**Vulnerability:** The rate limiter extracted the client IP address from the leftmost value of the `X-Forwarded-For` header (`split(',')[0]`). This allows attackers to bypass the rate limit by spoofing the header with random IP addresses, as the leftmost IP can be freely manipulated by the client.
**Learning:** When behind a reverse proxy, the proxy appends the real client IP to the end of the `X-Forwarded-For` list. The leftmost IP is untrusted and can be spoofed.
**Prevention:** Always extract the rightmost IP (`split(',').pop()`) from the `X-Forwarded-For` header, or use proxy-provided headers like `X-Real-IP` or `request.ip` if available in the framework, to ensure the IP cannot be spoofed by the client.
