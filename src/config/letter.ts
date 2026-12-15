export interface ChristmasLetterContent {
  readonly title: string
  readonly salutation: string
  readonly paragraphs: readonly string[]
  readonly closing: string
  readonly signature: string
}

export const DEFAULT_LETTER: ChristmasLetterContent = {
  title: 'A Christmas Note for You',
  salutation: 'Dear friend,',
  paragraphs: [
    'As the year slows down and the winter lights come on, I wanted to send you a quiet little corner of warmth.',
    'Thank you for the moments we shared, the kindness you bring, and the light you add to ordinary days.',
    'May this Christmas bring you peace, gentle joy, and everything your heart has been hoping for.',
  ],
  closing: 'With warmth and gratitude,',
  signature: 'Your Secret Santa',
}
