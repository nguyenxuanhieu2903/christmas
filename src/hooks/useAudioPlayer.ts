import { useCallback, useEffect, useRef, useState } from 'react'

export interface AudioPlayerState {
  isPlaying: boolean
  isMuted: boolean
  volume: number
  hasError: boolean
  togglePlay: () => void
  toggleMute: () => void
  setVolume: (volume: number) => void
}

/**
 * Controls a looping HTMLAudioElement. Playback only starts from togglePlay,
 * so it always follows a user interaction.
 */
export function useAudioPlayer(src: string, initialVolume: number): AudioPlayerState {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(initialVolume)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const audio = new Audio(src)
    audio.loop = true
    audio.preload = 'none'
    audioRef.current = audio

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)
    const handleError = () => {
      setIsPlaying(false)
      setHasError(true)
    }

    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('error', handleError)

    return () => {
      audio.pause()
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('error', handleError)
      audioRef.current = null
    }
  }, [src])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
    audio.muted = isMuted
  }, [src, volume, isMuted])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      return
    }

    setHasError(false)
    audio.play().catch(() => setHasError(true))
  }, [])

  const toggleMute = useCallback(() => setIsMuted((current) => !current), [])

  return { isPlaying, isMuted, volume, hasError, togglePlay, toggleMute, setVolume }
}
