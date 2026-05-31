## 2026-05-31 - Rate Limiting IP Spoofing
**Vulnerability:** IP spoofing via `x-forwarded-for` header for rate limit bypass.
**Learning:** Blindly trusting the leftmost IP in the `x-forwarded-for` header allows attackers to bypass rate limiting by prepending fake IPs.
**Prevention:** Extract the client IP correctly by checking `request.ip` or `x-real-ip` first, then securely parsing `x-forwarded-for` from right to left to find the first non-private IP.
