## 2024-06-08 - X-Forwarded-For Spoofing in Rate Limiter
**Vulnerability:** The rate limiter blindly trusted the leftmost IP in the `X-Forwarded-For` header, which is user-controlled and easily spoofable, leading to potential rate-limit bypass.
**Learning:** Using `split(',')[0]` on `X-Forwarded-For` is unsafe for security mechanisms because clients can prepend arbitrary IPs. The rightmost IPs are added by trusted proxies, but may be private IPs.
**Prevention:** Always evaluate the `X-Forwarded-For` chain from right-to-left to find the first non-private (public) IP, or use a reliable framework-provided IP.
