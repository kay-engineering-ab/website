import { useEffect, useState } from 'react'

// Logo artwork comes straight from the brand guidelines in Figma (public/brand/).
// The guidelines say to never set the logo in live type. The 3×3 grid is drawn
// here with the exact geometry of logo-wordmark-dark.svg so its squares can
// animate; the lettering is that same file with the grid removed.

// Square positions in the 360×76 logo, plus which squares form the K.
const COLS = [0, 27.3787, 54.7575]
const ROWS = [0, 27.3125, 54.625]
const K = [true, false, true, true, true, false, true, false, true]

// Intro timing: squares flicker on and off every TICK ms, fading over FADE ms,
// and each one locks into its final state between LOCK_MIN and LOCK_MAX ticks.
const TICK = 130
const FADE = 110
const LOCK_MIN = 4
const LOCK_MAX = 12

export function LogoWordmark({ className }: { className?: string }) {
  // Server render and no-JS show the finished K; the flicker runs after mount.
  const [cells, setCells] = useState(K)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lockAt = K.map(() => LOCK_MIN + Math.floor(Math.random() * (LOCK_MAX - LOCK_MIN + 1)))
    let tick = 0
    const flicker = () =>
      K.map((final, i) => (tick >= (lockAt[i] ?? 0) ? final : Math.random() < 0.5))

    setCells(flicker())
    const id = window.setInterval(() => {
      tick += 1
      setCells(flicker())
      if (tick >= LOCK_MAX) window.clearInterval(id)
    }, TICK)
    return () => window.clearInterval(id)
  }, [])

  return (
    <svg
      viewBox='0 0 360 76'
      width={360}
      height={76}
      role='img'
      aria-label='KAY Engineering'
      className={className}
    >
      {cells.map((on, i) => (
        <rect
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed 3×3 grid
          key={i}
          x={COLS[i % 3]}
          y={ROWS[Math.floor(i / 3)]}
          width={21.4268}
          height={21.375}
          rx={1.7856}
          fill='#F4F0E8'
          style={{
            fillOpacity: on ? 1 : 0.14,
            transition: `fill-opacity ${FADE}ms ease-in-out`,
          }}
        />
      ))}
      <image href='/brand/logo-wordmark-text-dark.svg' width={360} height={76} />
    </svg>
  )
}
