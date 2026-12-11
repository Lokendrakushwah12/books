"use client"
/** Current time, overridable with ?now=2027-01-15 for testing schedules. */
export function now() {
  if (typeof window === "undefined") return Date.now()
  const v = new URLSearchParams(window.location.search).get("now")
  const t = v ? Date.parse(v) : NaN
  return Number.isNaN(t) ? Date.now() : t
}
