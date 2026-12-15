/**
 * Minimal fixed-window rate limiter kept in memory.
 * Good enough to blunt form spam on a single server. On serverless hosts each
 * instance has its own memory, so swap this for a shared store (e.g. Upstash
 * Redis) if abuse becomes a problem.
 */
const MAX_TRACKED_KEYS = 5_000;
const hits = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit = 5, windowMs = 60_000): boolean {
  const now = Date.now();

  // Keep memory bounded: drop expired entries once the map gets large.
  if (hits.size > MAX_TRACKED_KEYS) {
    for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
  }

  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}
