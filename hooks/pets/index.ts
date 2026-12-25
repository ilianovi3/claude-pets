import { maineCoon, persian, ragdoll } from './cats'
import { black, dalmatian, red } from './dogs'
import { claude, patrick, rabbit } from './others'

/** Every pet by its name; a new one is added here, to `KINDS` and to the words in `locales/ru.ts`. */
export const PETS = { red, black, dalmatian, maineCoon, ragdoll, persian, rabbit, patrick, claude }
export type PetName = keyof typeof PETS

/** What the picker asks first: the engine's dialog holds four answers at most. */
export const KINDS = {
  dogs: ['red', 'black', 'dalmatian'],
  cats: ['maineCoon', 'ragdoll', 'persian'],
  hares: ['rabbit', 'patrick'],
  claude: ['claude'],
} as const satisfies Record<string, readonly PetName[]>
export type Kind = keyof typeof KINDS
