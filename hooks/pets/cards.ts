import type { PetName } from './index'

export const STATS = ['zoomies', 'patience', 'chaos', 'naps', 'snacks'] as const

export type Card = {
  name: string
  /** One line under the name in the menu. */
  about: string
  /** What `/pet` takes for this one beside its name. */
  words: readonly string[]
  /** Said when the work is done. */
  glad: string
  /** Said while Claude works; most have nothing to say. */
  busy?: string
  /** 0 to 100, in the order of `STATS`. For fun: nothing reads them but the menu. */
  stats: readonly [number, number, number, number, number]
}

export const CARDS: Record<PetName, Card> = {
  red: { name: 'Red shiba', about: 'watches you type', words: ['shiba', 'red'], glad: 'wow', stats: [64, 38, 52, 45, 70] },
  black: { name: 'Black shiba', about: 'the quiet one', words: ['black'], glad: 'wow', stats: [41, 72, 23, 58, 49] },
  dalmatian: { name: 'Dalmatian', about: 'counts its own spots', words: [], glad: 'woof!', stats: [95, 12, 77, 9, 63] },
  maineCoon: { name: 'Maine Coon', about: 'thinks it is a lion', words: ['mainecoon', 'coon'], glad: 'meow', stats: [30, 66, 41, 74, 88] },
  ragdoll: { name: 'Ragdoll', about: 'goes limp in meetings', words: [], glad: 'purr', stats: [8, 91, 5, 97, 42] },
  persian: { name: 'Persian', about: 'born to be brushed', words: [], glad: 'prrr', stats: [3, 19, 34, 88, 81] },
  blackCat: { name: 'Black cat', about: 'brings good luck only', words: ['blackcat'], glad: 'mrrp', stats: [57, 48, 86, 62, 35] },
  smokeCat: { name: 'Smoke cat', about: 'here, then gone', words: ['smokecat', 'smoke'], glad: 'mew', stats: [36, 77, 18, 71, 54] },
  lilacCat: { name: 'Lilac cat', about: 'knows it is pretty', words: ['lilaccat', 'lilac'], glad: 'mrow', stats: [27, 33, 45, 79, 66] },
  rabbit: { name: 'Lop rabbit', about: 'all ears, both hang low', words: ['rabbit', 'bunny', 'lop'], glad: 'hop!', stats: [83, 47, 29, 36, 55] },
  patrick: { name: 'Patrick', about: 'a hare, one more cabbage', words: ['hare'], glad: 'yum', busy: 'crunch', stats: [79, 25, 48, 14, 100] },
  elephant: { name: 'Elephant', about: 'never forgets a test', words: [], glad: 'toot!', busy: 'splash', stats: [22, 85, 31, 60, 93] },
  snowman: { name: 'Snowman', about: 'afraid of a hot reload', words: [], glad: 'hooray!', busy: 'brrr', stats: [15, 80, 26, 68, 37] },
  claude: { name: 'Claude', about: 'yes, that one', words: [], glad: 'done', stats: [50, 99, 11, 1, 0] },
}

/** The pet a person means by a word, or nothing. */
export function petOf(text: string): PetName | 'off' | undefined {
  const word = text.trim().toLowerCase()
  if (['off', 'none', 'no pet'].includes(word)) return 'off'

  return (Object.keys(CARDS) as PetName[]).find(x => [CARDS[x].name.toLowerCase(), ...CARDS[x].words].includes(word))
}
