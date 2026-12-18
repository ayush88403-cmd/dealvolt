import { useEffect, useState } from 'react'

export default function CountdownTimer() {
  const target = Date.now() + 1000 * 60 * 60 * 3 + 1000 * 60 * 32 + 1000 * 42
  const [remaining, setRemaining] = useState(target - Date.now())

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining(Math.max(target - Date.now(), 0))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const totalSeconds = Math.max(Math.floor(remaining / 1000), 0)
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0')
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')

  return (
    <div className="countdown-wrap" aria-live="polite">
      <span>{hours}</span>
      <span>:</span>
      <span>{minutes}</span>
      <span>:</span>
      <span>{seconds}</span>
    </div>
  )
}
