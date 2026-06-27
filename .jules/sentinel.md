## 2024-05-30 - Prevent X-Forwarded-For IP Spoofing
**Vulnerability:** The rate limiter extracted the leftmost IP from the X-Forwarded-For header (`split(',')[0]`), which is user-controlled and easily spoofed.
**Learning:** The leftmost IP in the X-Forwarded-For header cannot be trusted as it is the client's self-reported IP. Relying on it allows malicious actors to bypass rate limits.
**Prevention:** Prioritize `request.ip` or `x-real-ip`. If evaluating `X-Forwarded-For`, scan from right-to-left to find the first non-private IP added by trusted proxies, or fall back safely.
