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
  | 'rabbit'
  | 'patrick'
  | 'elephant'
  | 'snowman'
  | 'claude'

/** The whole pet, or its face. */
export type View = 'whole' | 'face'

declare module 'claude-code' {
  interface PluginState {
    pets: { chosen: Chosen; view: View }
  }
}
