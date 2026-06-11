## 2024-05-24 - Fix Rate Limit IP Spoofing
**Vulnerability:** The application used the leftmost IP in the `X-Forwarded-For` header for rate limiting, which can be trivially spoofed by a client adding their own `X-Forwarded-For` header before the request hits proxies.
**Learning:** Using `split(',')[0]` on `X-Forwarded-For` is a common anti-pattern that leads to rate limiting bypasses.
**Prevention:** Always prioritize trusted headers like `X-Real-IP` provided by the hosting platform, or evaluate the `X-Forwarded-For` chain from right-to-left to find the first untrusted public IP.
