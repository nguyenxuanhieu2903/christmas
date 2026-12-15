import { useEffect, useRef, useState } from 'react'
import { ChristmasLetter } from '../components/christmas/ChristmasLetter'
import { ChristmasTree, LightsToggle } from '../components/christmas/ChristmasTree'
import { MusicPlayer } from '../components/christmas/MusicPlayer'
import type { ChristmasLetterContent } from '../config/letter'
import styles from './ChristmasWorldPage.module.css'

interface ChristmasWorldPageProps {
  letter?: ChristmasLetterContent
}

export default function ChristmasWorldPage({ letter }: ChristmasWorldPageProps) {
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
      <div className={styles.actions}>
        <LightsToggle isLit={isLit} onToggle={() => setIsLit((current) => !current)} />
        <ChristmasLetter letter={letter} />
      </div>
      <MusicPlayer />
    </main>
  )
}

