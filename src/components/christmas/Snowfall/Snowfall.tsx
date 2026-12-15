import { useRef } from 'react'
import { useSnowfall } from '../../../hooks/useSnowfall'
import styles from './Snowfall.module.css'

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useSnowfall(canvasRef)

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
}
