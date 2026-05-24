## 2024-05-24 - Rate Limit Bypass via IP Spoofing
**Vulnerability:** Rate limiting was easily bypassed by spoofing the leftmost IP in the X-Forwarded-For header.
**Learning:** Using the leftmost IP (split(',')[0]) from X-Forwarded-For is fundamentally insecure as it is easily client-controlled.
**Prevention:** Always prioritize request.ip, x-real-ip, or evaluate the X-Forwarded-For chain from right-to-left to find the first non-private (public) IP.
