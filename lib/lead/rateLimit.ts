// In-memory sliding-window rate limiter for the lead endpoint.
//
// Scope and limits (deliberate): state lives in this Node.js process only.
// - A container restart/redeploy clears all windows.
// - With N app containers behind the proxy each keeps its own counters, so the
//   effective per-IP limit becomes up to N x the configured limit.
// Both are acceptable for a single-container deployment; a shared store
// (e.g. Redis) would be needed for strict limits across several containers.
// The global Telegram cap below bounds the damage in every case.

type Window = { hits: number[] }

const buckets = new Map<string, Window>()
let lastSweep = Date.now()
const MAX_KEYS = 10_000 // hard memory bound, even under an IP-rotating flood

function sweep(now: number, longestWindowMs: number) {
  if (now - lastSweep < 60_000 && buckets.size < MAX_KEYS) return
  lastSweep = now
  for (const [key, w] of buckets) {
    if (!w.hits.length || now - w.hits[w.hits.length - 1] > longestWindowMs) buckets.delete(key)
  }
  // Still too many keys: drop the oldest entries (Map keeps insertion order).
  if (buckets.size >= MAX_KEYS) {
    let excess = buckets.size - MAX_KEYS + 1000
    for (const key of buckets.keys()) { if (excess-- <= 0) break; buckets.delete(key) }
  }
}

export type Limit = { limit: number; windowMs: number }
export type RateResult = { ok: true } | { ok: false; retryAfterSec: number }

/**
 * Checks every limit for `key` and records the hit only if all of them pass,
 * so rejected requests do not extend the caller's own lockout.
 */
export function rateLimit(key: string, limits: Limit[], now = Date.now()): RateResult {
  const longest = Math.max(...limits.map(l => l.windowMs))
  sweep(now, longest)
  const w = buckets.get(key) ?? { hits: [] }
  w.hits = w.hits.filter(t => now - t < longest)
  for (const { limit, windowMs } of limits) {
    const inWindow = w.hits.filter(t => now - t < windowMs)
    if (inWindow.length >= limit) {
      const retryAfterSec = Math.max(1, Math.ceil((inWindow[0] + windowMs - now) / 1000))
      buckets.set(key, w)
      return { ok: false, retryAfterSec }
    }
  }
  w.hits.push(now)
  buckets.set(key, w)
  return { ok: true }
}

/** Test helper: clears all counters. */
export function __resetRateLimits() {
  buckets.clear()
}
