## 2024-06-13 - Rate Limiting Bypass via IP Spoofing
**Vulnerability:** Relying on the leftmost IP in the `X-Forwarded-For` header (`split(',')[0]`) for rate limiting allows clients to bypass limits by spoofing the header.
**Learning:** The leftmost IP in `X-Forwarded-For` is controlled by the client and cannot be trusted. Proxies append IPs to the right.
**Prevention:** Prioritize `request.ip` or `X-Real-IP`. If evaluating `X-Forwarded-For`, process it from right-to-left to find the first trusted/non-private IP added by your infrastructure.
