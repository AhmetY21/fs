## 2024-06-05 - Rate Limiter IP Spoofing Prevention
**Vulnerability:** Rate limiting relied on the first (leftmost) IP in the `x-forwarded-for` header, which is easily spoofable by users appending a fake IP, effectively bypassing rate limits.
**Learning:** The leftmost IP is attacker-controlled when clients pass their own `x-forwarded-for` header. Relying on it compromises the rate limit mechanism entirely.
**Prevention:** Evaluate the `x-forwarded-for` header chain from right-to-left to find the first public (non-private) IP, which represents the true client connected to the outermost trusted proxy.
