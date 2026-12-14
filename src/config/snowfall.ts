export interface SnowfallConfig {
  /** Viewport pixels allotted to each snowflake; larger means fewer flakes. */
  readonly areaPerFlake: number
  readonly minFlakes: number
  readonly maxFlakes: number
  readonly minRadius: number
  readonly maxRadius: number
  /** Fall speed range in CSS pixels per second. */
  readonly minSpeed: number
  readonly maxSpeed: number
  /** Horizontal sway amplitude range in CSS pixels per second. */
  readonly maxDrift: number
  readonly minOpacity: number
  readonly maxOpacity: number
  readonly maxPixelRatio: number
  /** Longest simulated frame step, to avoid jumps after a throttled frame. */
  readonly maxDeltaSeconds: number
}

export const SNOWFALL_CONFIG: SnowfallConfig = {
  areaPerFlake: 14000,
  minFlakes: 40,
  maxFlakes: 140,
  minRadius: 0.8,
  maxRadius: 2.8,
  minSpeed: 18,
  maxSpeed: 55,
  maxDrift: 14,
  minOpacity: 0.3,
  maxOpacity: 0.85,
  maxPixelRatio: 2,
  maxDeltaSeconds: 0.05,
}
