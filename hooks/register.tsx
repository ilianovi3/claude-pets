import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Chosen } from '../types'
import { ABOUT, HEADER, HERE, HIDDEN, HINT, KEPT, KIND_NAMES, NAMES, UNKNOWN, WHICH, WHO } from './locales/ru'
import { KINDS } from './pets'
import type { Kind } from './pets'
import { HEIGHT, WIDTH } from './pets/pet'

/** Two pixels to a terminal row, and one row over the head for a word. */
const ROWS = HEIGHT / 2 + 1
/** In a window narrower than this a pet would stand on the conversation, so there is none. */
const NARROW = 60

const chosen = atom({ plugin: 'pets', key: 'chosen' } as const, 'red')

const ALL = Object.keys(NAMES) as Chosen[]
const petOf = (text: string): Chosen | undefined => {
  const word = text.trim().toLowerCase()

  return ALL.find(x => x.toLowerCase() === word || NAMES[x].some(name => name.toLowerCase() === word))
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'pet', description: ABOUT, argumentHint: HINT, immediate: true })
    const kept = await $.store.get('chosen')
    const last = ALL.find(x => x === kept)
    if (last) await update($, chosen, () => last)

    return next(e)
  })

  on('command.run', { command: 'pet' }, async ($, e) => {
    let words = e.args

    if (words.trim() === '') {
      try {
        const kinds = Object.keys(KINDS) as Kind[]
        const answer = await $.ui.ask(WHO, { header: HEADER, options: kinds.map(x => KIND_NAMES[x]) })
        const kind = kinds.find(x => KIND_NAMES[x] === answer)
        const pets: readonly Chosen[] = kind ? KINDS[kind] : []
        const only = pets.length === 1 ? pets[0] : undefined
        words = only ?? (kind ? await $.ui.ask(WHICH, { header: HEADER, options: pets.map(x => NAMES[x][0]) }) : answer)
      } catch {
        return { text: KEPT, isTextDisplayOnly: true }
      }
    }

    const pet = petOf(words)
    if (!pet) return { text: UNKNOWN(ALL.map(x => NAMES[x][0].toLowerCase()).join(', ')), isTextDisplayOnly: true }

    await update($, chosen, () => pet)
    // Kept for the sessions to come.
    await $.store.set('chosen', pet)

    return { text: pet === 'off' ? HIDDEN : HERE(NAMES[pet][0]), isTextDisplayOnly: true }
  })

  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    const pet = await read($, chosen)
    if (pet === 'off' || (e.surface !== 'terminal' && e.surface !== 'desktop')) return next(e)

    const { Box, Client } = $.ui.resolve(e)
    const drawn = <Client key="pet" module="./pet.tsx" props={{ isWorking: e.props.isWorking, pet }} width={WIDTH} height={ROWS} />

    // Room beside the prompt: the cell keeps the columns, and the pet floats from it, for it is taller than the prompt.
    if (e.props.maxColumns >= WIDTH) {
      return (
        <Box width={WIDTH} height={1}>
          <Box position="absolute" bottom={0} left={0}>
            {drawn}
          </Box>
        </Box>
      )
    }

    if ((e.viewport?.columns ?? 0) < NARROW) return next(e)

    // No room: a cell of no width always fits, and the pet stands over the prompt at the right edge.
    return (
      <Box width={0} height={1}>
        <Box position="absolute" anchor="above" right={0}>
          {drawn}
        </Box>
      </Box>
    )
  })
}
