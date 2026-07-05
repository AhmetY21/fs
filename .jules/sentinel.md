## 2024-05-24 - Rate Limit Bypass via X-Forwarded-For Spoofing
**Vulnerability:** The rate limiting logic extracted the client IP using `split(',')[0]` on the `x-forwarded-for` header, which uses the leftmost IP. This allows an attacker to spoof their IP by prepending a fake IP to the header, bypassing the rate limit entirely.
**Learning:** The leftmost IP in an `x-forwarded-for` chain is entirely controlled by the client and cannot be trusted for security mechanisms. Proxies append the connecting IP to the end of the chain.
**Prevention:** Prioritize framework-provided IPs (e.g., `request.ip`), or evaluate the `x-forwarded-for` chain from right-to-left, skipping known private/internal proxy IP ranges to find the true client IP.
