## 2024-10-24 - Prevent X-Forwarded-For IP Spoofing
**Vulnerability:** The rate limiting middleware extracted client IP addresses using the leftmost value of the X-Forwarded-For header, which is user-controlled and easily spoofed.
**Learning:** Leftmost IPs in X-Forwarded-For are appended by the first proxy, but attackers can send their own forged headers. You must evaluate the chain right-to-left to find the first non-private IP, avoiding reverse() mutations on the original array by using a spread operator ([...ips].reverse()).
**Prevention:** Always prioritize request.ip or x-real-ip when available. When parsing X-Forwarded-For, find the first public IP from the right side of the chain instead of trusting the leftmost value blindly.
