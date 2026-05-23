
## 2025-05-23 - Rate Limit IP Spoofing via X-Forwarded-For
**Vulnerability:** IP Spoofing / Rate Limiting Bypass
**Learning:** Extracting the client IP directly from the leftmost value of `X-Forwarded-For` is dangerous because headers are easily spoofed by attackers, allowing them to bypass IP-based rate limiting.
**Prevention:** Always prioritize trusted values like `request.ip` or `X-Real-IP`, or properly parse `X-Forwarded-For` from right-to-left to find the first non-private public IP address.
