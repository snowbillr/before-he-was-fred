import { useLayoutEffect, useRef } from 'react'
import { random, useCurrentFrame } from 'remotion'
import { FPS, HEIGHT, WIDTH } from '../design.ts'

const flakes = Array.from({ length: 1500 }, (_, i) => [0, 1, 2, 3].map((k) => random(`flake-${i}-${k}`)))

/** Snow driven from right to left. `amount` 1 is a storm; `ink` 0 is white, 1 is grey, for pale backgrounds. */
export function Snow({ amount, ink = 0.25, speed = 1 }: { amount: number; ink?: number; speed?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const t = useCurrentFrame() / FPS
  useLayoutEffect(() => {
    const context = canvas.current!.getContext('2d')!
    context.clearRect(0, 0, WIDTH, HEIGHT)
    context.lineCap = 'round'
    flakes.slice(0, Math.round(Math.min(1.5, amount) * 1000)).forEach(([a, b, c, e], i) => {
      const depth = 0.25 + c * c * 1.5
      const vx = -(500 + 900 * Math.min(1, amount)) * depth * speed
      const vy = (170 + 130 * e) * depth * speed
      const w = WIDTH + 400, h = HEIGHT + 200
      const x = ((((a * w + vx * t) % w) + w) % w) - 200
      const y = ((((b * h + vy * t + Math.sin(t * 2 + a * 20) * 24) % h) + h) % h) - 100
      const grey = i % 3 === 0 ? 255 - 150 * ink : 255
      context.strokeStyle = `rgba(${grey},${grey},${grey + 2},${0.35 + 0.5 * e})`
      context.lineWidth = 1.2 + depth * 2.2
      context.beginPath()
      context.moveTo(x, y)
      context.lineTo(x - vx / FPS * 0.55, y - vy / FPS * 0.55)
      context.stroke()
    })
  })
  return <canvas ref={canvas} width={WIDTH} height={HEIGHT} style={{ position: 'absolute', inset: 0 }} />
}
