import { useState } from 'react'
import { Snowfall } from '../components/christmas/Snowfall'
import { WelcomeScreen } from '../components/christmas/WelcomeScreen'
import ChristmasWorldPage from '../pages/ChristmasWorldPage'

export default function App() {
  const [hasEntered, setHasEntered] = useState(false)

  return (
    <>
      <Snowfall />
      {hasEntered ? <ChristmasWorldPage /> : <WelcomeScreen onEnter={() => setHasEntered(true)} />}
    </>
  )
}
