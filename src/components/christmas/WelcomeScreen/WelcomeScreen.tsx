import EnterButton from './EnterButton'
import WelcomeContent from './WelcomeContent'
import WelcomeSubtitle from './WelcomeSubtitle'
import WelcomeTitle from './WelcomeTitle'
import styles from './WelcomeScreen.module.css'

const GREETING =
  'Wherever you are tonight, may your lights glow warm and your heart feel at home. This little gift is for you.'

interface WelcomeScreenProps {
  onEnter: () => void
}

export default function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  return (
    <main className={styles.screen}>
      <div className={styles.glow} aria-hidden="true" />
      <WelcomeContent>
        <WelcomeTitle />
        <WelcomeSubtitle>{GREETING}</WelcomeSubtitle>
        <EnterButton onEnter={onEnter} />
      </WelcomeContent>
    </main>
  )
}
