// Simple in-memory rate limiter for Next.js API routes

const rateLimit = new Map();

/**
 * Rate limit requests based on IP address.
 *
 * @param {string} ip - The IP address to rate limit.
 * @param {number} limit - Maximum number of requests allowed in the window. Default 10.
 * @param {number} windowMs - Time window in milliseconds. Default 60000 (1 minute).
 * @returns {boolean} - True if request is allowed, false if limit exceeded.
 */
/**
 * Safely extract the client IP address from the request.
 * Prioritizes request.ip, then x-real-ip, then evaluates X-Forwarded-For chain
 * from right-to-left to find the first non-private IP.
 */
export function getClientIp(request) {
  if (request.ip) return request.ip;

  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();

  const xff = request.headers.get('x-forwarded-for');
  if (xff) {
    const ips = xff.split(',').map(ip => ip.trim()).filter(Boolean);
    // Helper to check if IP is private
    const isPrivate = (ip) => {
      return /^(::1|127\.0\.0\.1|10\.|172\.(1[6-9]|2[0-9]|3[0-1])\.|192\.168\.|fc00:|fe80:)/.test(ip);
    };

    // Read from right to left (trusted proxies to client)
    for (let i = ips.length - 1; i >= 0; i--) {
      if (!isPrivate(ips[i])) {
        return ips[i];
      }
    }
    // If all are private, return the rightmost
    if (ips.length > 0) return ips[ips.length - 1];
  }

  return '127.0.0.1';
}

export function rateLimiter(ip, limit = 10, windowMs = 60000) {
  const now = Date.now();
  const record = rateLimit.get(ip) || { count: 0, startTime: now };

  // Check if window has expired
  if (now - record.startTime > windowMs) {
    // Reset window
    record.count = 1;
    record.startTime = now;
  } else {
    // Increment count
    record.count++;
  }

  rateLimit.set(ip, record);

  // Cleanup old entries periodically (every 100 requests)
  if (rateLimit.size > 1000) {
    // Basic cleanup: remove entries older than windowMs
    for (const [key, val] of rateLimit.entries()) {
      if (now - val.startTime > windowMs) {
        rateLimit.delete(key);
      }
    }
  }

  return record.count <= limit;
}
