import { maineCoon, persian, ragdoll } from './cats'
import { black, dalmatian, red } from './dogs'
import { claude, patrick, rabbit } from './others'

/** Every pet by its name, in the order of the menu. Its words and its card are in `cards.ts`. */
export const PETS = { red, black, dalmatian, maineCoon, ragdoll, persian, rabbit, patrick, claude }
export type PetName = keyof typeof PETS
export const ALL = Object.keys(PETS) as PetName[]
