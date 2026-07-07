## 2026-07-07 - Secure IP Extraction for Rate Limiting
**Vulnerability:** IP spoofing in rate limiting by naively trusting the leftmost IP in the `X-Forwarded-For` header.
**Learning:** The leftmost IP is client-controlled and easily spoofed. The rightmost IP can break behind multiple proxies. Prioritizing `request.ip` or `x-real-ip`, and evaluating `X-Forwarded-For` from right-to-left for the first public IP provides robust protection.
**Prevention:** Always use framework-provided IP properties or securely parse proxy headers from right-to-left when implementing IP-based rate limiting.
