## 2024-10-26 - IP Spoofing Rate Limit Bypass
**Vulnerability:** Rate limiting bypassed by spoofing `X-Forwarded-For` leftmost IP.
**Learning:** The leftmost IP in `X-Forwarded-For` is controlled by the client and trivially spoofed. Using it for security mechanisms like rate limiting allows easy bypasses.
**Prevention:** Prioritize `request.ip` or `X-Real-IP`. If using `X-Forwarded-For`, evaluate the chain from right-to-left to find the first public/non-private IP, representing the true client connecting to the outermost trusted proxy.
