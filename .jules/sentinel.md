## 2024-06-25 - X-Forwarded-For Spoofing
**Vulnerability:** Rate limiting relied on the leftmost IP in the `x-forwarded-for` header, which is easily spoofed by attackers to bypass limits.
**Learning:** The leftmost IP is controlled by the client. Using it directly for security mechanisms like rate limiting leaves the application vulnerable to spoofing.
**Prevention:** Prioritize `request.ip` or `x-real-ip`. If evaluating `x-forwarded-for`, parse from right-to-left and select the first non-private (public) IP.
