import { blackCat, lilacCat, maineCoon, persian, ragdoll, smokeCat } from './cats'
import {
  angler,
  anglerWhole,
  astronaut,
  astronautWhole,
  beach,
  beachWhole,
  blaster,
  blasterWhole,
  builder,
  builderWhole,
  coder,
  coderWhole,
  cowboy,
  cowboyWhole,
  detective,
  detectiveWhole,
  lifter,
  lifterWhole,
  thrower,
  throwerWhole,
} from './claudes'
import { black, dalmatian, red } from './dogs'
import { beaver, beaverWhole } from './beaver'
import { hyrax, hyraxWhole } from './hyrax'
import { capybara, capybaraWhole } from './capybara'
import { elephant } from './elephant'
import { arcticFox, arcticFoxWhole, fox, foxWhole } from './foxes'
import { ghost, ghostWhole } from './ghost'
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
  beach,
  detective,
  coder,
  red,
  black,
  dalmatian,
  maineCoon,
  ragdoll,
  persian,
  blackCat,
  smokeCat,
  lilacCat,
  fox,
  arcticFox,
  rabbit,
  patrick,
  capybara,
  beaver,
  hyrax,
  elephant,
  snowman,
  ghost,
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
    beach: beachWhole,
    detective: detectiveWhole,
    coder: coderWhole,
    red: redWhole,
    black: blackWhole,
    dalmatian: dalmatianWhole,
    maineCoon: maineCoonWhole,
    ragdoll: ragdollWhole,
    persian: persianWhole,
    blackCat: blackCatWhole,
    smokeCat: smokeCatWhole,
    lilacCat: lilacCatWhole,
    fox: foxWhole,
    arcticFox: arcticFoxWhole,
    rabbit: rabbitWhole,
    patrick: patrickWhole,
    capybara: capybaraWhole,
    beaver: beaverWhole,
    hyrax: hyraxWhole,
    elephant: elephantWhole,
    snowman: snowmanWhole,
    ghost: ghostWhole,
  },
  face: FACES,
}

/** The cards of the menu, left to right, and the styles each one goes through. */
export const KINDS = {
  Claude: ['claude', 'cowboy', 'angler', 'lifter', 'builder', 'thrower', 'astronaut', 'blaster', 'beach', 'detective', 'coder'],
  Dog: ['red', 'black', 'dalmatian'],
  Cat: ['maineCoon', 'ragdoll', 'persian', 'blackCat', 'smokeCat', 'lilacCat'],
  Fox: ['fox', 'arcticFox'],
  Rabbit: ['rabbit', 'patrick'],
  Capybara: ['capybara'],
  Beaver: ['beaver'],
  Hyrax: ['hyrax'],
  Elephant: ['elephant'],
  Snowman: ['snowman'],
  Ghost: ['ghost'],
} as const satisfies Record<string, readonly PetName[]>
export type Kind = keyof typeof KINDS
