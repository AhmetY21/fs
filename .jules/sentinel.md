## 2024-05-21 - Fix rate limit bypass via IP spoofing
**Vulnerability:** Rate limiting bypass via IP spoofing in the X-Forwarded-For header.
**Learning:** Using the leftmost IP from X-Forwarded-For allows attackers to easily spoof their IP address, bypassing rate limits.
**Prevention:** Prioritize request.ip or x-real-ip, and evaluate X-Forwarded-For from right-to-left to find the first non-private IP.
