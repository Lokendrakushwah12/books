"use client"
import { useCallback, useEffect, useRef, useState } from "react"

/** Elapsed simulated time in ms, advanced by requestAnimationFrame while running. */
export function useClock(durationMs: number, speed = 1) {
  const [t, setT] = useState(durationMs)
  const [running, setRunning] = useState(false)
  const raf = useRef(0)
  const start = useCallback(() => {
    cancelAnimationFrame(raf.current)
    const t0 = performance.now()
    setRunning(true)
    const step = (now: number) => {
      const e = Math.min(durationMs, (now - t0) * speed)
      setT(e)
      if (e < durationMs) raf.current = requestAnimationFrame(step)
      else setRunning(false)
    }
    setT(0)
    raf.current = requestAnimationFrame(step)
  }, [durationMs, speed])
  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  return { t, running, start, done: t >= durationMs }
}
