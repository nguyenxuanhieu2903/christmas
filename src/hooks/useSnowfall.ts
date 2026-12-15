import { useEffect, type RefObject } from 'react'
import { SNOWFALL_CONFIG } from '../config/snowfall'
import {
  createSnowflakes,
  drawSnowflakes,
  stepSnowflakes,
  type SnowBounds,
  type Snowflake,
} from '../components/christmas/Snowfall/snowflakes'

const FALLBACK_COLOR = '#e8e6df'

/**
 * Runs a single requestAnimationFrame loop that renders snowfall on the canvas.
 * Pauses while the page is hidden and renders one static frame when the user
 * prefers reduced motion.
 */
export function useSnowfall(canvasRef: RefObject<HTMLCanvasElement | null>): void {
  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const config = SNOWFALL_CONFIG
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const color =
      getComputedStyle(canvas).getPropertyValue('--color-snow-white').trim() || FALLBACK_COLOR

    let bounds: SnowBounds = { width: 0, height: 0 }
    let flakes: Snowflake[] = []
    let frameId = 0
    let lastTimestamp = 0
    let elapsedSeconds = 0

    const render = () => drawSnowflakes(context, flakes, bounds, color)

    const tick = (timestamp: number) => {
      const deltaSeconds = Math.min(
        (timestamp - lastTimestamp) / 1000,
        config.maxDeltaSeconds,
      )
      lastTimestamp = timestamp
      elapsedSeconds += deltaSeconds
      stepSnowflakes(flakes, bounds, deltaSeconds, elapsedSeconds)
      render()
      frameId = requestAnimationFrame(tick)
    }

    const stop = () => {
      cancelAnimationFrame(frameId)
      frameId = 0
    }

    const start = () => {
      if (frameId !== 0 || motionQuery.matches || document.hidden) return
      lastTimestamp = performance.now()
      frameId = requestAnimationFrame(tick)
    }

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, config.maxPixelRatio)
      bounds = { width: canvas.clientWidth, height: canvas.clientHeight }
      canvas.width = Math.round(bounds.width * pixelRatio)
      canvas.height = Math.round(bounds.height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      flakes = createSnowflakes(bounds, config)
      render()
    }

    const handleVisibilityChange = () => (document.hidden ? stop() : start())

    const handleMotionChange = () => {
      stop()
      if (motionQuery.matches) render()
      else start()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    motionQuery.addEventListener('change', handleMotionChange)

    resize()
    start()

    return () => {
      stop()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      motionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [canvasRef])
}
