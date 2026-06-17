## 2024-06-18 - Rate Limit Bypass via X-Forwarded-For Spoofing
**Vulnerability:** API rate limiter used the leftmost IP from the X-Forwarded-For header, allowing trivial IP spoofing by attackers to bypass limits.
**Learning:** The leftmost IP in X-Forwarded-For is client-controlled. Additionally, `reverse()` mutates arrays in-place in JavaScript, requiring a copied array (`[...ips].reverse()`) for safe fallback iteration when parsing headers.
**Prevention:** Prioritize `request.ip` or `X-Real-IP`, and when parsing X-Forwarded-For, evaluate the chain from right-to-left to find the first non-private IP. Always copy arrays before reversing.
