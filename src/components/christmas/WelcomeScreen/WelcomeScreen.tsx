import { useState } from 'react'
import EnterButton from './EnterButton'
import WelcomeContent from './WelcomeContent'
import WelcomeSubtitle from './WelcomeSubtitle'
import WelcomeTitle from './WelcomeTitle'
import styles from './WelcomeScreen.module.css'

const GREETING =
  'Wherever you are tonight, may your lights glow warm and your heart feel at home. This little gift is for you.'
const ENTERED_MESSAGE =
  'The magic is still being wrapped. Come back soon, something wonderful is on its way.'

export default function WelcomeScreen() {
  const [hasEntered, setHasEntered] = useState(false)

  return (
    <main className={styles.screen}>
      <div className={styles.glow} aria-hidden="true" />
      <WelcomeContent>
        <WelcomeTitle />
        <WelcomeSubtitle>{hasEntered ? ENTERED_MESSAGE : GREETING}</WelcomeSubtitle>
        <EnterButton hasEntered={hasEntered} onEnter={() => setHasEntered(true)} />
      </WelcomeContent>
    </main>
  )
}
