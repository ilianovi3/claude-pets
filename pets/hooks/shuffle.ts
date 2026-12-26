import type { Chosen, Shuffle } from '../types'
import { ALL, KINDS } from './pets'
import type { PetName } from './pets'

/** What the shuffle takes the next pet from: nothing, every pet, the styles of the pet that is there, the favourites. */
export const MODES = ['off', 'any', 'styles', 'favourites'] as const
export type Mode = (typeof MODES)[number]

/** Before a person says otherwise: another style of the same pet, every five minutes. */
export const FIRST: Shuffle = { mode: 'styles', minutes: 5, views: false }
/** In minutes: six seconds, a day, and the ends of a wait by chance. */
const LEAST = 0.1
const MOST = 1440
const CHANCE = [1, 60] as const
const STEP = 5

/** What `/pet shuffle` takes for each. */
const WORDS: Record<string, Mode> = {
  any: 'any', all: 'any', styles: 'styles', style: 'styles',
  favourites: 'favourites', favorites: 'favourites', favs: 'favourites', fav: 'favourites',
}

/** A whole number or a fraction, with a dot or a comma. */
export function minutesOf(text: string): number | undefined {
  if (!/^(\d{1,4}([.,]\d{0,2})?|[.,]\d{1,2})$/.test(text)) return undefined
  const minutes = Number(text.replace(',', '.'))

  return minutes > 0 ? Math.min(MOST, Math.max(LEAST, minutes)) : undefined
}

/** The next multiple of five, up or down; under five stands one minute, and under that "by chance". */
export function stepped(minutes: Shuffle['minutes'], by: 1 | -1): Shuffle['minutes'] {
  if (minutes === 'random') return by > 0 ? CHANCE[0] : 'random'
  if (by > 0) return Math.min(MOST, (Math.floor(minutes / STEP) + 1) * STEP)
  if (minutes > STEP) return (Math.ceil(minutes / STEP) - 1) * STEP

  return minutes > CHANCE[0] ? CHANCE[0] : 'random'
}

/** How long until the next pet. By chance it is thrown anew each time. */
export function waitOf(minutes: Shuffle['minutes']): number {
  return (minutes === 'random' ? CHANCE[0] + Math.random() * (CHANCE[1] - CHANCE[0]) : minutes) * 60_000
}

/** Another pet than the one that is there, or nothing when there is no other. */
export function nextOf(mode: Mode, now: PetName, favourites: readonly PetName[]): PetName | undefined {
  const kind = Object.values(KINDS).find(x => x.some(y => y === now)) ?? []
  const pool = { off: [], any: ALL, styles: kind, favourites }[mode].filter(x => x !== now)

  return pool[Math.floor(Math.random() * pool.length)]
}

export const isIdle = ({ mode, views }: Shuffle) => mode === 'off' && !views

/** `/pet shuffle any 7.5`, `fav random`, `10`, `views`, `views off`; `off` alone stops it all. Nothing for words it does not know. */
export function shuffleOf(words: readonly string[], now: Shuffle): Shuffle | undefined {
  let next = now

  for (const [i, word] of words.entries()) {
    const isOfViews = ['view', 'views'].includes(words[i - 1] ?? '')
    if (['view', 'views'].includes(word)) next = { ...next, views: true }
    if (['view', 'views'].includes(word) || (word === 'on' && isOfViews)) continue

    if (word === 'off') {
      next = isOfViews ? { ...next, views: false } : { ...next, mode: 'off', views: false }
      continue
    }

    const mode = Object.hasOwn(WORDS, word) ? WORDS[word] : undefined
    const minutes = word === 'random' ? word : minutesOf(word)
    if (mode) next = { ...next, mode }
    else if (minutes !== undefined) next = { ...next, mode: isIdle(next) ? 'any' : next.mode, minutes }
    else return undefined
  }

  return next
}

/** What the store kept, or what a menu sent, if it is a shuffle at all. */
export function readShuffle(value: unknown): Shuffle | undefined {
  const { mode, minutes, views } = (value ?? {}) as { mode?: unknown; minutes?: unknown; views?: unknown }
  const known = MODES.find(x => x === mode)
  const wait = minutes === 'random' ? minutes : typeof minutes === 'number' ? minutesOf(String(minutes)) : undefined

  return known && wait !== undefined ? { mode: known, minutes: wait, views: views === true } : undefined
}

export const readFavourites = (value: unknown): PetName[] | undefined => (Array.isArray(value) ? ALL.filter(x => value.includes(x)) : undefined)

export const wordsOf = (minutes: Shuffle['minutes']) => (minutes === 'random' ? `${CHANCE[0]} to ${CHANCE[1]} min by chance` : `${minutes} min`)

/** What `/pet shuffle` answers. */
export function toldOf({ mode, minutes, views }: Shuffle, favourites: readonly PetName[], pet: Chosen): string {
  if (mode === 'off') return views ? `Whole and face take turns, every ${wordsOf(minutes)}.` : 'Shuffle is off.'
  const from = { any: 'any pet', styles: 'another style of the same pet', favourites: `one of your favourites (${favourites.length})` }[mode]
  const idle = pet === 'off' ? ' There is no pet now, take one first.' : nextOf(mode, pet, favourites) ? '' : ' There is no other one to change to yet.'

  return `Shuffle: ${from}, every ${wordsOf(minutes)}${views ? ', whole and face in turns' : ''}.${idle}`
}
