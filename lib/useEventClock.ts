'use client'
import { useEffect, useState } from 'react'
/** Preserve server/build markup at hydration, then use real time on every visitor's device. */
export function useEventClock(initialNow?: number): number | null {
  const [now, setNow] = useState<number | null>(initialNow ?? null)
  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const timer = window.setInterval(tick, 30000)
    document.addEventListener('visibilitychange', tick)
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', tick) }
  }, [])
  return now
}
