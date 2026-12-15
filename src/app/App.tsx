import { useState } from 'react'
import { Snowfall } from '../components/christmas/Snowfall'
import { WelcomeScreen } from '../components/christmas/WelcomeScreen'
import { useRecipient } from '../hooks/useRecipient'
import ChristmasWorldPage from '../pages/ChristmasWorldPage'

export default function App() {
  const [hasEntered, setHasEntered] = useState(false)
  const recipient = useRecipient()

  return (
    <>
      <Snowfall />
      {hasEntered ? (
        <ChristmasWorldPage letter={recipient.letter} />
      ) : (
        <WelcomeScreen
          greeting={recipient.welcomeGreeting}
          onEnter={() => setHasEntered(true)}
        />
      )}
    </>
  )
}
