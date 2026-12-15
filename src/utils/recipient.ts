import { DEFAULT_RECIPIENT, RECIPIENTS, type RecipientProfile } from '../config/recipients'

const RECIPIENT_PARAM = 'to'
const VALID_RECIPIENT_ID = /^[a-z0-9-]{1,32}$/

/**
 * Extracts and strictly validates the recipient ID from a URL query string.
 * Returns null if the parameter is missing or contains invalid characters.
 */
export function parseRecipientId(search: string): string | null {
  const params = new URLSearchParams(search)
  const raw = params.get(RECIPIENT_PARAM)
  if (!raw) return null

  const normalized = raw.trim().toLowerCase()
  if (!VALID_RECIPIENT_ID.test(normalized)) return null

  return normalized
}

/**
 * Resolves a recipient profile safely from the URL query string.
 * Falls back to DEFAULT_RECIPIENT for missing, invalid, or unknown IDs.
 */
export function resolveRecipient(search: string): RecipientProfile {
  const id = parseRecipientId(search)
  if (!id || !Object.hasOwn(RECIPIENTS, id)) {
    return DEFAULT_RECIPIENT
  }

  return RECIPIENTS[id]
}
