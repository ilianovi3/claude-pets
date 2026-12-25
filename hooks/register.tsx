import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Chosen, View } from '../types'
import { ALL, VIEWS } from './pets'
import { CARDS, petOf } from './pets/cards'
import { HEIGHT, WIDTH } from './pets/pet'

/** Two pixels to a terminal row, and one row over the head for a word. */
const ROWS = HEIGHT / 2 + 1
/** Free columns between the pet and the window's right edge. */
const EDGE = 2
/** In a window narrower than this a pet would stand on the conversation, so there is none. */
const NARROW = 60
const MENU = 'pets'

const chosen = atom({ plugin: 'pets', key: 'chosen' } as const, 'red')
const view = atom({ plugin: 'pets', key: 'view' } as const, 'whole')
const names = () => [...ALL.map(x => CARDS[x].name), 'off'].join(', ')

/** macOS Terminal, which places half blocks its own way: see `draw.ts`. */
const isAppleTerminal = async ($: EngineInterface) => (await $.env.get('TERM_PROGRAM')) === 'Apple_Terminal'

async function choose($: EngineInterface, pet: Chosen, look?: View) {
  await update($, chosen, () => pet)
  // Kept for the sessions to come.
  await $.store.set('chosen', pet)
  if (!look) return
  await update($, view, () => look)
  await $.store.set('view', look)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'pet', description: 'Pick a pet to sit beside the prompt', argumentHint: '[name] [whole | face] | off', immediate: true })
    const kept = await $.store.get('chosen')
    const last = [...ALL, 'off' as const].find(x => x === kept)
    if (last) await update($, chosen, () => last)
    const seen = await $.store.get('view')
    const look = VIEWS.find(x => x === seen)
    if (look) await update($, view, () => look)

    return next(e)
  })

  on('command.run', { command: 'pet' }, async ($, e) => {
    if (e.args.trim() === '') {
      const { isPlaced } = await $.ui.open({ id: MENU, title: 'Pets', placement: 'full', closeOnEscape: true, holdToasts: true, rows: 26 })

      return isPlaced ? {} : { text: `Pets: ${names()}. Take one with /pet <name>.`, isTextDisplayOnly: true }
    }

    // The last word may be a view: `/pet persian face`, or `/pet face` for the pet that is there.
    const words = e.args.trim().toLowerCase().split(/\s+/)
    const look = VIEWS.find(x => x === words[words.length - 1])
    const name = (look ? words.slice(0, -1) : words).join(' ')
    const pet = name === '' ? await read($, chosen) : petOf(name)
    if (!pet) return { text: `No such pet. There are: ${names()}.`, isTextDisplayOnly: true }
    await choose($, pet, look)

    return { text: pet === 'off' ? 'No pet now. /pet brings one back.' : `${CARDS[pet].name} is here.`, isTextDisplayOnly: true }
  })

  on('ui.render', { component: 'Pane', requestId: MENU }, async ($, e) => {
    const now = await read($, chosen)

    if (e.surface !== 'terminal' && e.surface !== 'desktop') {
      const { Text } = $.ui.resolve(e)

      return <Text>{`Pets: ${names()}. Take one with /pet <name>.`}</Text>
    }

    const { Client } = $.ui.resolve(e)

    return <Client key="menu" module="./menu.tsx" props={{ chosen: now, view: await read($, view), isApple: await isAppleTerminal($) }} width="100%" height={Math.max(1, e.props.scroll.bodyRows)} autoFocus />
  })

  on('ui.message', { element: 'menu' }, async ($, e, next) => {
    const data = e.data as { pick?: unknown; view?: unknown } | null
    const pet = [...ALL, 'off' as const].find(x => x === data?.pick)

    if (pet) {
      await choose($, pet, VIEWS.find(x => x === data?.view))
      await $.ui.close({ id: MENU })
    }

    return next(e)
  })

  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    const pet = await read($, chosen)
    if (pet === 'off' || (e.surface !== 'terminal' && e.surface !== 'desktop')) return next(e)

    const isApple = await isAppleTerminal($)
    const { Box, Client } = $.ui.resolve(e)
    const drawn = <Client key="pet" module="./pet.tsx" props={{ isWorking: e.props.isWorking, pet, view: await read($, view), isApple }} width={WIDTH} height={ROWS} />

    // Room beside the prompt: the cell keeps the columns, and the pet floats from it, for it is taller than the prompt.
    if (e.props.maxColumns >= WIDTH + EDGE) {
      return (
        <Box width={WIDTH + EDGE} height={1}>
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
        <Box position="absolute" anchor="above" right={EDGE}>
          {drawn}
        </Box>
      </Box>
    )
  })
}
