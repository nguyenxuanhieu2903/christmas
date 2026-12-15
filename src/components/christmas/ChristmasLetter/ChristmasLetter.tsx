import { useEffect, useId, useRef } from 'react'
import { DEFAULT_LETTER, type ChristmasLetterContent } from '../../../config/letter'
import styles from './ChristmasLetter.module.css'

interface ChristmasLetterProps {
  letter?: ChristmasLetterContent
}

function isPointerOutside(event: PointerEvent, dialog: HTMLDialogElement): boolean {
  const rect = dialog.getBoundingClientRect()
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
}

export default function ChristmasLetter({ letter = DEFAULT_LETTER }: ChristmasLetterProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    dialog.setAttribute('closedby', 'any')

    if ('closedBy' in HTMLDialogElement.prototype) return

    let pressedOutside = false
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isPointerOutside(event, dialog)
    }
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isPointerOutside(event, dialog)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', handlePointerDown)
    dialog.addEventListener('pointerup', handlePointerUp)

    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown)
      dialog.removeEventListener('pointerup', handlePointerUp)
    }
  }, [])

  const openLetter = () => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    dialog.showModal()
  }

  return (
    <>
      <button type="button" className={styles.trigger} onClick={openLetter}>
        Read the letter
      </button>

      <dialog ref={dialogRef} className={styles.dialog} aria-labelledby={titleId}>
        <article className={styles.sheet}>
          <header className={styles.header}>
            <h1 id={titleId} className={styles.title}>
              {letter.title}
            </h1>
          </header>

          <div className={styles.body}>
            <p className={styles.salutation}>{letter.salutation}</p>
            {letter.paragraphs.map((paragraph, index) => (
              <p key={index} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <footer className={styles.footer}>
            <div className={styles.signOff}>
              <p className={styles.closing}>{letter.closing}</p>
              <p className={styles.signature}>{letter.signature}</p>
            </div>
            <form method="dialog">
              <button type="submit" className={styles.closeButton} autoFocus>
                Close letter
              </button>
            </form>
          </footer>
        </article>
      </dialog>
    </>
  )
}
