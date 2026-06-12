
## 2024-05-24 - Rate Limiting IP Spoofing
**Vulnerability:** The rate limiter blindly trusted the leftmost IP in the `X-Forwarded-For` header (`split(',')[0]`), which is easily spoofed by attackers, allowing rate limit bypass.
**Learning:** Attackers can inject fake IPs into the `X-Forwarded-For` header. The leftmost IP is the most easily manipulated.
**Prevention:** Extract the IP by parsing the `X-Forwarded-For` chain from right-to-left to find the first non-private, public IP address, or fallback to `x-real-ip`.
