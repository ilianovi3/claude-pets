import { blackCat, lilacCat, maineCoon, persian, ragdoll, smokeCat } from './cats'
import { black, dalmatian, red } from './dogs'
import { elephant } from './elephant'
import { claude, patrick, rabbit } from './others'
import { snowman } from './snowman'

/** Every pet by its name. Its words and its numbers are in `cards.ts`. */
export const PETS = { claude, red, black, dalmatian, maineCoon, ragdoll, persian, blackCat, smokeCat, lilacCat, rabbit, patrick, elephant, snowman }
export type PetName = keyof typeof PETS
export const ALL = Object.keys(PETS) as PetName[]

/** The cards of the menu, left to right, and the styles each one goes through. */
export const KINDS = {
  Claude: ['claude'],
  Dog: ['red', 'black', 'dalmatian'],
  Cat: ['maineCoon', 'ragdoll', 'persian', 'blackCat', 'smokeCat', 'lilacCat'],
  Rabbit: ['rabbit', 'patrick'],
  Elephant: ['elephant'],
  Snowman: ['snowman'],
} as const satisfies Record<string, readonly PetName[]>
export type Kind = keyof typeof KINDS
