## 2024-05-24 - IP Spoofing Rate Limit Bypass
**Vulnerability:** Rate limiting implementation used the leftmost IP address from the `X-Forwarded-For` header (`.split(',')[0]`). This allows attackers to bypass rate limits by freely spoofing this value in their request headers.
**Learning:** The leftmost IP in `X-Forwarded-For` is untrusted because it originates from the client. Proxies append IPs to this header, meaning the rightmost IP is the most reliable indicator of the immediate client connection.
**Prevention:** Always prioritize `request.ip`, `x-real-ip`, or extract the last IP in the `X-Forwarded-For` chain (e.g., `forwardedFor.split(',').pop()`) when identifying clients for security controls like rate limiting.
