import type { ReactNode } from 'react'
import styles from './WelcomeContent.module.css'

interface WelcomeContentProps {
  children: ReactNode
}

export default function WelcomeContent({ children }: WelcomeContentProps) {
  return <div className={styles.content}>{children}</div>
}
