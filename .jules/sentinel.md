## 2024-06-23 - IP Spoofing in Rate Limiter
**Vulnerability:** Rate limiting bypass via IP spoofing using the leftmost IP in X-Forwarded-For header.
**Learning:** The leftmost IP in X-Forwarded-For is easily spoofed by attackers, making rate limiting ineffective.
**Prevention:** Always evaluate the X-Forwarded-For chain from right-to-left to find the first non-private (public) IP or prioritize request.ip.
