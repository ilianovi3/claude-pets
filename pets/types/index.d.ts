/** `off`, or a pet's name: a key of `PETS` in hooks/pets/index.ts. */
export type Chosen =
  | 'off'
  | 'red'
  | 'black'
  | 'dalmatian'
  | 'maineCoon'
  | 'ragdoll'
  | 'persian'
  | 'blackCat'
  | 'smokeCat'
  | 'lilacCat'
  | 'fox'
  | 'arcticFox'
  | 'rabbit'
  | 'patrick'
  | 'capybara'
  | 'beaver'
  | 'hyrax'
  | 'elephant'
  | 'snowman'
  | 'ghost'
  | 'claude'
  | 'cowboy'
  | 'angler'
  | 'lifter'
  | 'builder'
  | 'thrower'
  | 'astronaut'
  | 'blaster'
  | 'beach'
  | 'detective'
  | 'coder'

/** The whole pet, or its face. */
export type View = 'whole' | 'face'

/**
 * What the pet changes to by itself, and after how many minutes; `random` throws a wait of 1 to 60 minutes each time.
 * With `views` the whole pet and its face take turns, whether the pet changes or not.
 */
export type Shuffle = { mode: 'off' | 'any' | 'styles' | 'favourites'; minutes: number | 'random'; views: boolean }

declare module 'claude-code' {
  interface PluginState {
    pets: { chosen: Chosen; view: View; shuffle: Shuffle; favourites: Exclude<Chosen, 'off'>[] }
  }
}
