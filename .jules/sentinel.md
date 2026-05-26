## 2024-05-26 - Prevent IP Spoofing in Rate Limiting
**Vulnerability:** Rate limiting relied on the leftmost IP from the `X-Forwarded-For` header (`split(',')[0]`), which can be trivially spoofed by clients to bypass the limit.
**Learning:** The leftmost IP in `X-Forwarded-For` is client-provided and untrustworthy. Only the IPs appended by trusted proxies (reading right-to-left) can be verified.
**Prevention:** Prioritize `request.ip` or `x-real-ip`. If parsing `X-Forwarded-For`, iterate from right-to-left and select the first non-private (public) IP to find the true client IP appended by the edge proxy.
