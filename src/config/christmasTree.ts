export type LightTone = 'gold' | 'snow' | 'berry'

export interface TreeLight {
  readonly id: string
  readonly x: number
  readonly y: number
  readonly tone: LightTone
  readonly delaySeconds: number
}

interface TreeTier {
  readonly apexY: number
  readonly baseY: number
  readonly halfWidth: number
  readonly rows: number
}

export const TREE_CENTER_X = 150

export const TREE_TIERS: readonly TreeTier[] = [
  { apexY: 50, baseY: 150, halfWidth: 60, rows: 2 },
  { apexY: 100, baseY: 235, halfWidth: 85, rows: 3 },
  { apexY: 160, baseY: 350, halfWidth: 115, rows: 3 },
]

const LIGHT_TONES: readonly LightTone[] = ['gold', 'snow', 'berry']
const ROW_SPREAD = 0.72
const DELAY_STEP_SECONDS = 0.37
const DELAY_CYCLE_SECONDS = 3

function buildTreeLights(): TreeLight[] {
  const lights: TreeLight[] = []

  TREE_TIERS.forEach((tier, tierIndex) => {
    for (let row = 0; row < tier.rows; row += 1) {
      const progress = (row + 1) / (tier.rows + 1)
      const y = tier.apexY + (tier.baseY - tier.apexY) * progress
      const reach = tier.halfWidth * progress * ROW_SPREAD
      const count = row + 2 + tierIndex

      for (let column = 0; column < count; column += 1) {
        const index = lights.length
        lights.push({
          id: `light-${index}`,
          x: TREE_CENTER_X - reach + (2 * reach * column) / (count - 1),
          y,
          tone: LIGHT_TONES[index % LIGHT_TONES.length],
          delaySeconds: (index * DELAY_STEP_SECONDS) % DELAY_CYCLE_SECONDS,
        })
      }
    }
  })

  return lights
}

export const TREE_LIGHTS: readonly TreeLight[] = buildTreeLights()
