## 2024-05-31 - IP Spoofing in Rate Limiting
**Vulnerability:** Rate limiting relied on the leftmost IP in `x-forwarded-for`, which is user-controlled and trivial to spoof, allowing attackers to bypass rate limits.
**Learning:** The leftmost IP in `x-forwarded-for` is easily spoofed. The rightmost IP is added by the last proxy but may break behind multiple proxies.
**Prevention:** Prioritize `request.ip` or `x-real-ip`. If evaluating `x-forwarded-for`, iterate from right-to-left to find the first non-private (public) IP.
