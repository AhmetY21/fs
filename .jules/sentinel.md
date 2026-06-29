## 2025-02-12 - Prevent Rate-Limiting IP Spoofing
**Vulnerability:** The rate limiter blindly trusted the leftmost IP in the `X-Forwarded-For` header (`split(',')[0]`), which is trivially spoofed by a malicious client.
**Learning:** In Next.js API routes, extracting client IPs securely requires checking `request.ip`, `x-real-ip`, or evaluating the `X-Forwarded-For` chain right-to-left to bypass untrusted client-provided IPs and find the first non-private IP appended by a trusted proxy.
**Prevention:** Never use the leftmost IP from `X-Forwarded-For` for security mechanisms like rate-limiting without validation. Use a right-to-left evaluation of the IP chain or rely on `request.ip` if provided by the framework.
