import type { SnowfallConfig } from '../../../config/snowfall'

export interface Snowflake {
  x: number
  y: number
  radius: number
  speed: number
  drift: number
  phase: number
  opacity: number
}

export interface SnowBounds {
  readonly width: number
  readonly height: number
}

const SWAY_FREQUENCY = 0.6

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min)
}

export function getFlakeCount(bounds: SnowBounds, config: SnowfallConfig): number {
  const target = Math.round((bounds.width * bounds.height) / config.areaPerFlake)
  return Math.min(config.maxFlakes, Math.max(config.minFlakes, target))
}

export function createSnowflakes(bounds: SnowBounds, config: SnowfallConfig): Snowflake[] {
  const count = getFlakeCount(bounds, config)
  return Array.from({ length: count }, () => ({
    x: Math.random() * bounds.width,
    y: Math.random() * bounds.height,
    radius: randomBetween(config.minRadius, config.maxRadius),
    speed: randomBetween(config.minSpeed, config.maxSpeed),
    drift: randomBetween(-config.maxDrift, config.maxDrift),
    phase: Math.random() * Math.PI * 2,
    opacity: randomBetween(config.minOpacity, config.maxOpacity),
  }))
}

/** Advances flakes in place; no allocations per frame. */
export function stepSnowflakes(
  flakes: Snowflake[],
  bounds: SnowBounds,
  deltaSeconds: number,
  elapsedSeconds: number,
): void {
  for (const flake of flakes) {
    flake.y += flake.speed * deltaSeconds
    flake.x += Math.sin(elapsedSeconds * SWAY_FREQUENCY + flake.phase) * flake.drift * deltaSeconds

    if (flake.y - flake.radius > bounds.height) {
      flake.y = -flake.radius
      flake.x = Math.random() * bounds.width
    }
    if (flake.x < -flake.radius) flake.x = bounds.width + flake.radius
    if (flake.x > bounds.width + flake.radius) flake.x = -flake.radius
  }
}

export function drawSnowflakes(
  context: CanvasRenderingContext2D,
  flakes: readonly Snowflake[],
  bounds: SnowBounds,
  color: string,
): void {
  context.clearRect(0, 0, bounds.width, bounds.height)
  context.fillStyle = color
  for (const flake of flakes) {
    context.globalAlpha = flake.opacity
    context.beginPath()
    context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2)
    context.fill()
  }
  context.globalAlpha = 1
}
