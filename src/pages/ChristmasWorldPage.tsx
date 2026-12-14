import { useEffect, useRef, useState } from 'react'
import { ChristmasTree, LightsToggle } from '../components/christmas/ChristmasTree'
import { MusicPlayer } from '../components/christmas/MusicPlayer'
import styles from './ChristmasWorldPage.module.css'

export default function ChristmasWorldPage() {
  const [isLit, setIsLit] = useState(false)
  const pageRef = useRef<HTMLElement>(null)

  useEffect(() => {
    pageRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <main ref={pageRef} className={styles.page} tabIndex={-1}>
      <h1 className={styles.visuallyHidden}>The Christmas tree</h1>
      <div className={styles.tree}>
        <ChristmasTree isLit={isLit} />
      </div>
      <LightsToggle isLit={isLit} onToggle={() => setIsLit((current) => !current)} />
      <MusicPlayer />
    </main>
  )
}

