import { DEFAULT_VOLUME, MUSIC_SRC } from '../../../config/music'
import { useAudioPlayer } from '../../../hooks/useAudioPlayer'
import styles from './MusicPlayer.module.css'

export default function MusicPlayer() {
  const { isPlaying, isMuted, volume, hasError, togglePlay, toggleMute, setVolume } =
    useAudioPlayer(MUSIC_SRC, DEFAULT_VOLUME)

  return (
    <section className={styles.player} aria-label="Christmas music">
      <button type="button" className={styles.button} onClick={togglePlay} aria-pressed={isPlaying}>
        {isPlaying ? 'Pause music' : 'Play music'}
      </button>
      <button type="button" className={styles.button} onClick={toggleMute} aria-pressed={isMuted}>
        {isMuted ? 'Unmute' : 'Mute'}
      </button>
      <label className={styles.volume}>
        <span className={styles.volumeLabel}>Volume</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
        />
      </label>
      <p className={styles.status} role="status">
        {hasError ? 'Music unavailable right now.' : ''}
      </p>
    </section>
  )
}
