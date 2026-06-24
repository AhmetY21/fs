## 2024-06-24 - Rate Limiting Bypass via X-Forwarded-For Spoofing
**Vulnerability:** The application used the leftmost IP from the `X-Forwarded-For` header for rate limiting, which allows attackers to easily spoof their IP and bypass limits.
**Learning:** The leftmost IP is controlled by the client and is untrustworthy. Trusting it for security mechanisms like rate limiting defeats the purpose of the control.
**Prevention:** Always prioritize trusted proxy headers like `request.ip` or `X-Real-IP`, or evaluate the `X-Forwarded-For` chain from right-to-left to find the first non-private IP.
