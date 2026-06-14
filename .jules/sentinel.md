## 2024-06-14 - Prevent IP Spoofing in Rate Limiting
**Vulnerability:** Rate limit bypass via IP spoofing using the leftmost IP in the `X-Forwarded-For` header.
**Learning:** The leftmost IP in `X-Forwarded-For` is easily controlled by attackers. Relying on it for security mechanisms like rate limiting allows simple bypass.
**Prevention:** Prioritize `request.ip` or `X-Real-IP`, and fallback to evaluating the `X-Forwarded-For` chain from right-to-left to identify the first non-private IP.
