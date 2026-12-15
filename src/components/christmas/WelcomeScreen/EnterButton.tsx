import styles from './EnterButton.module.css'

interface EnterButtonProps {
  onEnter: () => void
}

export default function EnterButton({ onEnter }: EnterButtonProps) {
  return (
    <button type="button" className={styles.button} onClick={onEnter}>
      Enter the Christmas World
    </button>
  )
}
