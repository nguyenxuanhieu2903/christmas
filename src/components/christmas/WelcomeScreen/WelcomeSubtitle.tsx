import type { ReactNode } from 'react'
import styles from './WelcomeSubtitle.module.css'

interface WelcomeSubtitleProps {
  children: ReactNode
}

export default function WelcomeSubtitle({ children }: WelcomeSubtitleProps) {
  return (
    <p className={styles.subtitle} aria-live="polite">
      {children}
    </p>
  )
}
