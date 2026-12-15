import { DEFAULT_RECIPIENT } from '../../../config/recipients'
import EnterButton from './EnterButton'
import WelcomeContent from './WelcomeContent'
import WelcomeSubtitle from './WelcomeSubtitle'
import WelcomeTitle from './WelcomeTitle'
import styles from './WelcomeScreen.module.css'

interface WelcomeScreenProps {
  greeting?: string
  onEnter: () => void
}

export default function WelcomeScreen({
  greeting = DEFAULT_RECIPIENT.welcomeGreeting,
  onEnter,
}: WelcomeScreenProps) {
  return (
    <main className={styles.screen}>
      <div className={styles.glow} aria-hidden="true" />
      <WelcomeContent>
        <WelcomeTitle />
        <WelcomeSubtitle>{greeting}</WelcomeSubtitle>
        <EnterButton onEnter={onEnter} />
      </WelcomeContent>
    </main>
  )
}
