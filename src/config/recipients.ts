import { DEFAULT_LETTER, type ChristmasLetterContent } from './letter'

export interface RecipientProfile {
  readonly id: string
  readonly name: string
  readonly welcomeGreeting: string
  readonly letter: ChristmasLetterContent
}

export const DEFAULT_RECIPIENT: RecipientProfile = {
  id: 'default',
  name: 'Friend',
  welcomeGreeting:
    'Wherever you are tonight, may your lights glow warm and your heart feel at home. This little gift is for you.',
  letter: DEFAULT_LETTER,
}

export const RECIPIENTS: Readonly<Record<string, RecipientProfile>> = {
  family: {
    id: 'family',
    name: 'Family',
    welcomeGreeting:
      'For the home that always keeps its lights on. Wishing our family a warm, peaceful, and joyful Christmas.',
    letter: {
      title: 'Home for Christmas',
      salutation: 'Dear family,',
      paragraphs: [
        'No matter how busy the year gets, knowing I have you all to come back to is the greatest gift of all.',
        'Thank you for your quiet support, the laughter around the table, and the warmth you bring to every season.',
        'Wishing everyone good health, gentle days ahead, and a Christmas filled with love.',
      ],
      closing: 'Always with love,',
      signature: 'Your family member',
    },
  },
  friends: {
    id: 'friends',
    name: 'Friends',
    welcomeGreeting:
      'To the friends who made this year brighter—may your Christmas night sparkle with laughter and good memories.',
    letter: {
      title: 'Cheers to a Magical Christmas',
      salutation: 'Dear friends,',
      paragraphs: [
        'Thank you for every late-night talk, shared laugh, and moment that turned an ordinary day into a favorite memory.',
        'Life is lighter and warmer with you around, and I am grateful we got to spend another year together.',
        'Here is to a cozy Christmas and even better adventures waiting in the new year.',
      ],
      closing: 'Warmest wishes,',
      signature: 'Your friend',
    },
  },
  love: {
    id: 'love',
    name: 'My Favorite Person',
    welcomeGreeting:
      'Out of all the lights this winter, you are still my favorite glow. This little Christmas world was made for you.',
    letter: {
      title: 'A Little Christmas Magic, Just for You',
      salutation: 'My dearest,',
      paragraphs: [
        'Thank you for being my calm in the rush, my favorite laugh, and the warmest part of my year.',
        'Every season feels brighter with you beside me, and tonight I just wanted to wrap a tiny piece of that feeling into a gift for you.',
        'May this Christmas wrap you in comfort, happiness, and all the love you deserve.',
      ],
      closing: 'Forever yours,',
      signature: 'Always me',
    },
  },
}
