/** `off`, or a pet's name: a key of `PETS` in hooks/pets/index.ts. */
export type Chosen =
  | 'off'
  | 'red'
  | 'black'
  | 'dalmatian'
  | 'maineCoon'
  | 'ragdoll'
  | 'persian'
  | 'rabbit'
  | 'patrick'
  | 'claude'

declare module 'claude-code' {
  interface PluginState {
    pets: { chosen: Chosen }
  }
}
