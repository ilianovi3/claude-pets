import { blackCat, lilacCat, maineCoon, persian, ragdoll, smokeCat } from './cats'
import {
  angler,
  anglerWhole,
  astronaut,
  astronautWhole,
  blaster,
  blasterWhole,
  builder,
  builderWhole,
  cowboy,
  cowboyWhole,
  lifter,
  lifterWhole,
  thrower,
  throwerWhole,
} from './claudes'
import { black, dalmatian, red } from './dogs'
import { elephant } from './elephant'
import { claude, claudeWhole, patrick, rabbit } from './others'
import type { Pet } from './pet'
import { snowman } from './snowman'
import {
  blackCatWhole,
  blackWhole,
  dalmatianWhole,
  elephantWhole,
  lilacCatWhole,
  maineCoonWhole,
  patrickWhole,
  persianWhole,
  rabbitWhole,
  ragdollWhole,
  redWhole,
  smokeCatWhole,
  snowmanWhole,
} from './whole'

const FACES = {
  claude,
  cowboy,
  angler,
  lifter,
  builder,
  thrower,
  astronaut,
  blaster,
  red,
  black,
  dalmatian,
  maineCoon,
  ragdoll,
  persian,
  blackCat,
  smokeCat,
  lilacCat,
  rabbit,
  patrick,
  elephant,
  snowman,
}
export type PetName = keyof typeof FACES
export const ALL = Object.keys(FACES) as PetName[]

/** A pet from its ears to its paws, or its face alone. */
export const VIEWS = ['whole', 'face'] as const
export type View = (typeof VIEWS)[number]

/** Every pet, by the view and by its name. Its words and its numbers are in `cards.ts`. */
export const PETS: Record<View, Record<PetName, Pet>> = {
  whole: {
    claude: claudeWhole,
    cowboy: cowboyWhole,
    angler: anglerWhole,
    lifter: lifterWhole,
    builder: builderWhole,
    thrower: throwerWhole,
    astronaut: astronautWhole,
    blaster: blasterWhole,
    red: redWhole,
    black: blackWhole,
    dalmatian: dalmatianWhole,
    maineCoon: maineCoonWhole,
    ragdoll: ragdollWhole,
    persian: persianWhole,
    blackCat: blackCatWhole,
    smokeCat: smokeCatWhole,
    lilacCat: lilacCatWhole,
    rabbit: rabbitWhole,
    patrick: patrickWhole,
    elephant: elephantWhole,
    snowman: snowmanWhole,
  },
  face: FACES,
}

/** The cards of the menu, left to right, and the styles each one goes through. */
export const KINDS = {
  Claude: ['claude', 'cowboy', 'angler', 'lifter', 'builder', 'thrower', 'astronaut', 'blaster'],
  Dog: ['red', 'black', 'dalmatian'],
  Cat: ['maineCoon', 'ragdoll', 'persian', 'blackCat', 'smokeCat', 'lilacCat'],
  Rabbit: ['rabbit', 'patrick'],
  Elephant: ['elephant'],
  Snowman: ['snowman'],
} as const satisfies Record<string, readonly PetName[]>
export type Kind = keyof typeof KINDS
