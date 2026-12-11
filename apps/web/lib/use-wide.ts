"use client"
import { useSyncExternalStore } from "react"

const QUERY = "(min-width: 640px)"
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(QUERY)
  m.addEventListener("change", cb)
  return () => m.removeEventListener("change", cb)
}

/** True at the sm breakpoint and up; drives CardGroup column counts. */
export const useWide = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => true)
