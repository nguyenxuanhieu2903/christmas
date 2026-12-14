import styles from './EnterButton.module.css'

interface EnterButtonProps {
  hasEntered: boolean
  onEnter: () => void
}

export default function EnterButton({ hasEntered, onEnter }: EnterButtonProps) {
  return (
    <button
      type="button"
      className={styles.button}
      onClick={onEnter}
      aria-pressed={hasEntered}
      data-entered={hasEntered}
    >
      Enter the Christmas World
    </button>
  )
}
