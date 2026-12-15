import { useEffect, useState } from 'react'
import type { RecipientProfile } from '../config/recipients'
import { resolveRecipient } from '../utils/recipient'

export function useRecipient(): RecipientProfile {
  const [recipient, setRecipient] = useState<RecipientProfile>(() =>
    resolveRecipient(window.location.search),
  )

  useEffect(() => {
    const handlePopState = () => {
      setRecipient(resolveRecipient(window.location.search))
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  return recipient
}
