import { TREE_CENTER_X, TREE_LIGHTS, TREE_TIERS } from '../../../config/christmasTree'
import styles from './ChristmasTree.module.css'

interface ChristmasTreeProps {
  isLit: boolean
}

const STAR_POINTS = '150,24 155,38 170,38 158,47 162,62 150,53 138,62 142,47 130,38 145,38'

export default function ChristmasTree({ isLit }: ChristmasTreeProps) {
  return (
    <svg
      className={styles.tree}
      data-lit={isLit}
      viewBox="0 0 300 400"
      role="img"
      aria-label={isLit ? 'Christmas tree with glowing lights' : 'Christmas tree'}
    >
      <rect className={styles.trunk} x="135" y="350" width="30" height="30" rx="3" />
      {TREE_TIERS.map((tier) => (
        <polygon
          key={tier.apexY}
          className={styles.tier}
          points={`${TREE_CENTER_X},${tier.apexY} ${TREE_CENTER_X - tier.halfWidth},${tier.baseY} ${TREE_CENTER_X + tier.halfWidth},${tier.baseY}`}
        />
      ))}
      <polygon className={styles.star} points={STAR_POINTS} />
      {TREE_LIGHTS.map((light) => (
        <circle
          key={light.id}
          className={styles.light}
          data-tone={light.tone}
          cx={light.x}
          cy={light.y}
          r="4"
          style={{ animationDelay: `${light.delaySeconds}s` }}
        />
      ))}
    </svg>
  )
}
