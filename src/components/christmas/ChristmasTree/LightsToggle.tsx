import styles from './LightsToggle.module.css'

interface LightsToggleProps {
  isLit: boolean
  onToggle: () => void
}

export default function LightsToggle({ isLit, onToggle }: LightsToggleProps) {
  return (
    <button type="button" className={styles.button} onClick={onToggle} aria-pressed={isLit}>
      {isLit ? 'Turn off the lights' : 'Light the tree'}
    </button>
  )
}
