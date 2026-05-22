## 2024-05-24 - Rate Limit Bypass via IP Spoofing
**Vulnerability:** The rate limiter extracted the client IP using `split(',')[0]` on the `X-Forwarded-For` header, which is easily spoofed by attackers injecting a fake IP at the start of the header.
**Learning:** The leftmost IP in `X-Forwarded-For` is unverified user input. The rightmost IP is added by the last proxy, and reading right-to-left until a non-private IP is found is the secure way to determine the true client origin behind reverse proxies.
**Prevention:** Always use a secure IP extraction method (like prioritizing `request.ip` or safely parsing `X-Forwarded-For` from right-to-left) rather than blindly trusting the first entry in the header.
