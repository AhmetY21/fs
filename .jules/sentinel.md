## 2024-06-07 - Rate Limiting Bypass via X-Forwarded-For Spoofing
**Vulnerability:** Rate limiting relied on the leftmost IP in the X-Forwarded-For header, which can be easily spoofed by attackers.
**Learning:** The leftmost IP is untrusted because clients can append arbitrary IPs before the proxy chain. The rightmost IP can also be problematic behind multiple proxies.
**Prevention:** Extract the IP by checking `request.ip`, `X-Real-IP`, or evaluating the `X-Forwarded-For` chain from right-to-left to find the first public IP.
