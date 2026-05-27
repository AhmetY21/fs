
## 2024-05-27 - Fix rate limit bypass via IP spoofing
**Vulnerability:** Extracting the leftmost IP from `X-Forwarded-For` for rate limiting allows attackers to spoof their IP by prepending a fake IP to the header, bypassing the limit.
**Learning:** The leftmost IP is untrusted as it's set by the client. Only IPs appended by trusted reverse proxies can be relied upon.
**Prevention:** Evaluate the `X-Forwarded-For` chain right-to-left to find the first public, non-private IP, or use `request.ip` or `X-Real-IP` if configured correctly by a trusted proxy.
