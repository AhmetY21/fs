## 2024-05-28 - X-Forwarded-For Spoofing
**Vulnerability:** Rate limiting IP extraction blindly trusted the leftmost IP in the X-Forwarded-For header (`split(',')[0]`).
**Learning:** The leftmost IP in X-Forwarded-For is controlled by the client and easily spoofed, allowing attackers to bypass IP-based rate limiting entirely by forging the header on each request.
**Prevention:** Always extract IP defensively: check `request.ip` or `x-real-ip` first, then evaluate the `X-Forwarded-For` chain from right-to-left to find the first non-private IP.
