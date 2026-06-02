## 2024-06-02 - Rate Limiting IP Spoofing Prevention
**Vulnerability:** The rate limiter was extracting the leftmost IP from the `x-forwarded-for` header (`split(',')[0]`). This allows attackers to easily bypass rate limits by spoofing the header with arbitrary IPs.
**Learning:** In Next.js API routes, taking the leftmost IP in a proxy chain is insecure as it can be client-controlled.
**Prevention:** Evaluate the `x-forwarded-for` chain from right-to-left to find the first non-private (public) IP, falling back to the rightmost IP if only private IPs are present, to prevent spoofing.
