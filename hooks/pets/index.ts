import { maineCoon, persian, ragdoll } from './cats'
import { black, dalmatian, red } from './dogs'
import { elephant } from './elephant'
import { claude, patrick, rabbit } from './others'

/** Every pet by its name. Its words and its numbers are in `cards.ts`. */
export const PETS = { red, black, dalmatian, maineCoon, ragdoll, persian, rabbit, patrick, elephant, claude }
export type PetName = keyof typeof PETS
export const ALL = Object.keys(PETS) as PetName[]

/** The cards of the menu, left to right, and the styles each one goes through. */
export const KINDS = {
  Dog: ['red', 'black', 'dalmatian'],
  Cat: ['maineCoon', 'ragdoll', 'persian'],
  Rabbit: ['rabbit', 'patrick'],
  Elephant: ['elephant'],
  Claude: ['claude'],
} as const satisfies Record<string, readonly PetName[]>
export type Kind = keyof typeof KINDS
