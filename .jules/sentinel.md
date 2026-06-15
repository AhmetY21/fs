## 2023-10-27 - Rate Limit Bypass via IP Spoofing
**Vulnerability:** The application blindly trusted the leftmost IP in the `X-Forwarded-For` header for rate limiting, allowing attackers to spoof their IP and bypass the limit.
**Learning:** The leftmost IP is client-controlled and easily forged. `X-Forwarded-For` must be parsed from right-to-left to find the first non-private IP injected by trusted proxies.
**Prevention:** Prioritize `request.ip` or `x-real-ip`. If using `X-Forwarded-For`, iterate from right-to-left and select the first public IP, ignoring easily spoofed left-most entries.
