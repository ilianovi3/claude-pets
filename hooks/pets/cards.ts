import type { PetName } from './index'

export const STATS = ['zoomies', 'patience', 'chaos', 'naps', 'snacks'] as const

export type Card = {
  name: string
  kind: string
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
  red: { name: 'Red shiba', kind: 'dog', about: 'watches you type', words: ['shiba', 'red'], glad: 'wow', stats: [64, 38, 52, 45, 70] },
  black: { name: 'Black shiba', kind: 'dog', about: 'the quiet one', words: ['black'], glad: 'wow', stats: [41, 72, 23, 58, 49] },
  dalmatian: { name: 'Dalmatian', kind: 'dog', about: 'counts its own spots', words: [], glad: 'woof!', stats: [95, 12, 77, 9, 63] },
  maineCoon: { name: 'Maine Coon', kind: 'cat', about: 'thinks it is a lion', words: ['mainecoon', 'coon'], glad: 'meow', stats: [30, 66, 41, 74, 88] },
  ragdoll: { name: 'Ragdoll', kind: 'cat', about: 'goes limp in meetings', words: [], glad: 'purr', stats: [8, 91, 5, 97, 42] },
  persian: { name: 'Persian', kind: 'cat', about: 'not impressed', words: [], glad: 'fine.', stats: [3, 19, 34, 88, 81] },
  rabbit: { name: 'Rabbit', kind: 'rabbit', about: 'hears every build fail', words: ['bunny'], glad: 'hop!', stats: [83, 47, 29, 36, 55] },
  patrick: { name: 'Patrick', kind: 'hare', about: 'one more cabbage', words: ['hare'], glad: 'yum', busy: 'crunch', stats: [79, 25, 48, 14, 100] },
  claude: { name: 'Claude', kind: 'AI', about: 'yes, that one', words: [], glad: 'done', stats: [50, 99, 11, 1, 0] },
}

/** The pet a person means by a word, or nothing. */
export function petOf(text: string): PetName | 'off' | undefined {
  const word = text.trim().toLowerCase()
  if (['off', 'none', 'no pet'].includes(word)) return 'off'

  return (Object.keys(CARDS) as PetName[]).find(x => [CARDS[x].name.toLowerCase(), ...CARDS[x].words].includes(word))
}
