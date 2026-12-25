import type { ClientModule } from 'claude-code'

import { rowsOf } from './draw'
import { KINDS, PETS, VIEWS } from './pets'
import type { Kind, PetName, View } from './pets'
import { CARDS, STATS } from './pets/cards'

type Choice = Kind | 'off'

const CHOICES: readonly Choice[] = [...(Object.keys(KINDS) as Kind[]), 'off']
const CARD = 28
const NO_PET = 13
const GAP = 2
const BAR = 10
const TICK_MS = 600
/** The card's rows with the stats and without them, for a low window. */
const TALL = 19
const LOW = 13
/** The row a chosen card is raised by, a blank one, and three lines of words. */
const AROUND = 5
/** The row of a raised card that shows its styles: under the frame, the head line and the pet. */
const STYLES_ROW = 9
/** The row that shows the view, under the frame. */
const VIEW_ROW = 1
/** The sky over and under the cards: where, in shares of the free room, and what. */
const STARS = [
  [0.03, 0.7, '*'], [0.12, 0.2, '·'], [0.22, 0.55, '.'], [0.31, 0.1, '*'], [0.44, 0.8, "'"], [0.52, 0.3, '·'],
  [0.63, 0.65, '*'], [0.71, 0.15, '.'], [0.82, 0.5, "'"], [0.9, 0.85, '·'], [0.97, 0.35, '*'],
] as const

const widthOf = (choice: Choice) => (choice === 'off' ? NO_PET : CARD)

export type Seat = { choice: Choice; x: number; width: number }

/** The cards that fit, the chosen one among them, each with its first column. */
export function seatsOf(at: number, columns: number): Seat[] {
  let from = at
  let to = at
  let total = widthOf(CHOICES[at] ?? 'off')

  // Neighbours are taken in turns, right and left, while there is room.
  for (let isGrowing = true; isGrowing; ) {
    isGrowing = false
    for (const next of [to + 1, from - 1]) {
      const choice = CHOICES[next]
      if (!choice || total + GAP + widthOf(choice) > columns) continue
      total += GAP + widthOf(choice)
      from = Math.min(from, next)
      to = Math.max(to, next)
      isGrowing = true
    }
  }

  let x = Math.max(0, Math.floor((columns - total) / 2))

  return CHOICES.slice(from, to + 1).map(choice => {
    const seat = { choice, x, width: widthOf(choice) }
    x += seat.width + GAP

    return seat
  })
}

const stylesOf = (choice: Choice): readonly PetName[] => (choice === 'off' ? [] : KINDS[choice])
const heightOf = (rows: number) => (rows === 0 || rows >= TALL + AROUND ? TALL : LOW)
const topOf = (rows: number) => Math.max(0, Math.floor((rows - heightOf(rows) - AROUND) / 2))

/** The card in front, the style each kind is turned to, and the view of them all. */
type Board = { at: number; tick: number; view: View; styles: Partial<Record<Choice, number>> }
/** Changed in place, as the moods of `pet.tsx` are and for the same reason. */
const boards = new WeakMap<object, Board>()

const Menu: ClientModule<{ chosen: PetName | 'off'; view: View; isApple: boolean }, number> = (props, surface) => {
  const { Box, Text } = surface.elements
  let board = boards.get(surface)

  if (!board) {
    const worn = CHOICES.find(x => x === props.chosen || stylesOf(x).some(y => y === props.chosen)) ?? 'off'
    const born: Board = {
      at: CHOICES.indexOf(worn),
      tick: 0,
      view: props.view,
      styles: { [worn]: Math.max(0, stylesOf(worn).findIndex(x => x === props.chosen)) },
    }
    let drawn = 0
    const redraw = () => {
      surface.setState(++drawn)
    }
    const front = () => CHOICES[born.at] ?? 'off'
    const take = () => surface.post({ pick: stylesOf(front())[born.styles[front()] ?? 0] ?? 'off', view: born.view })
    const go = (to: number) => {
      born.at = (to + CHOICES.length) % CHOICES.length
      born.tick = 0
      redraw()
    }
    const turn = (by: number) => {
      const count = stylesOf(front()).length
      if (count < 2) return
      born.styles[front()] = ((born.styles[front()] ?? 0) + by + count) % count
      born.tick = 0
      redraw()
    }
    const look = () => {
      born.view = VIEWS[1 - VIEWS.indexOf(born.view)] ?? 'whole'
      born.tick = 0
      redraw()
    }
    boards.set(surface, born)
    surface.every(TICK_MS, () => {
      if (!surface.isWindowFocused || surface.isMotionReduced) return
      born.tick++
      redraw()
    })
    surface.onKey(event => {
      if (event.key === 'left') go(born.at - 1)
      if (event.key === 'right') go(born.at + 1)
      if (event.key === 'up') turn(-1)
      if (event.key === 'down') turn(1)
      // Tab never comes here: Claude Code moves its focus with it.
      if (event.key === 'space' || event.key === ' ') look()
      if (event.key === 'return') take()
    })
    surface.onPointer(event => {
      if (event.type !== 'down') return
      const seat = seatsOf(born.at, surface.columns).find(x => event.x >= x.x && event.x < x.x + x.width)
      if (!seat) return
      // The first click brings a card to the front, the second takes it; one on its dots turns the style, one on the view changes it.
      if (seat.choice !== front()) go(CHOICES.indexOf(seat.choice))
      else if (event.y === topOf(surface.rows) + VIEW_ROW && seat.choice !== 'off') look()
      else if (event.y === topOf(surface.rows) + STYLES_ROW && stylesOf(seat.choice).length > 1) turn(1)
      else take()
    })
    board = born
  }

  const { at, tick, styles, view } = board
  const height = heightOf(surface.rows)
  const isTall = height === TALL
  const top = topOf(surface.rows)
  const seats = seatsOf(at, surface.columns || 140)

  const cardOf = ({ choice, width }: Seat) => {
    const isAt = choice === CHOICES[at]
    const frame = { width, height, borderStyle: 'round', borderColor: isAt ? 'text' : 'inactive', borderDimColor: !isAt, marginTop: isAt ? 0 : 1 }
    const all = stylesOf(choice)
    const style = styles[choice] ?? 0
    const name = all[style]

    if (!name) {
      return (
        <Box {...frame} flexDirection="column" alignItems="center" justifyContent="center">
          <Text dimColor={!isAt}>no pet</Text>
          <Text>{props.chosen === 'off' ? '★' : ' '}</Text>
        </Box>
      )
    }

    const pet = PETS[view][name]
    const card = CARDS[name]
    const pose = isAt ? (pet.work[tick % pet.work.length] ?? {}) : {}
    const dots = all.length > 1 ? all.map((_, i) => (i === style ? '●' : '○')).join(' ') : ' '

    return (
      <Box {...frame} flexDirection="column" paddingX={1}>
        <Box justifyContent="space-between">
          <Box gap={1}>
            {name === props.chosen && <Text>★</Text>}
            {isAt &&
              VIEWS.map(x => (
                <Text dimColor={x !== view} underline={x === view}>
                  {x}
                </Text>
              ))}
          </Box>
          <Text dimColor={!isAt}>{choice}</Text>
        </Box>
        <Box flexDirection="column" alignItems="center">
          {rowsOf(pet, [pose], props.isApple).map(row => (
            <Text>
              {row.map(run => (
                <Text color={run.color} backgroundColor={run.backgroundColor} inverse={run.inverse}>
                  {run.text}
                </Text>
              ))}
            </Text>
          ))}
          <Text dimColor={!isAt}>{isAt && all.length > 1 ? `↑ ${dots} ↓` : dots}</Text>
        </Box>
        <Text bold={isAt}>{card.name}</Text>
        <Text dimColor>{card.about}</Text>
        {isTall && <Text> </Text>}
        {isTall &&
          STATS.map((stat, i) => {
            const value = card.stats[i] ?? 0
            const filled = Math.round((value / 100) * BAR)

            return (
              <Text>
                <Text dimColor>{stat.padEnd(10)}</Text>
                <Text backgroundColor={isAt ? 'text' : 'inactive'}>{' '.repeat(filled)}</Text>
                <Text backgroundColor="userMessageBackground">{' '.repeat(BAR - filled)}</Text>
                <Text dimColor>{String(value).padStart(4)}</Text>
              </Text>
            )
          })}
      </Box>
    )
  }

  const first = CHOICES.indexOf(seats[0]?.choice ?? 'off')
  const last = first + seats.length
  const more = [first > 0 && `‹ ${first} more`, last < CHOICES.length && `${CHOICES.length - last} more ›`].filter(Boolean).join('   ')

  const under = top + height + AROUND
  const skies = [[0, top], [under, surface.rows - under]] as const
  const stars = skies.flatMap(([from, rows], sky) =>
    rows < 2
      ? []
      : STARS.map(([x, y, star], i) => (
          <Box position="absolute" left={Math.floor((sky ? 1 - x : x) * (surface.columns - 1))} top={from + Math.floor(y * rows)}>
            <Text dimColor={(tick + i) % 7 !== 0}>{star}</Text>
          </Box>
        )),
  )

  return (
    <Box flexDirection="column" width={surface.columns || undefined} height={surface.rows || undefined}>
      {stars}
      {top > 0 && <Box height={top} />}
      <Box height={height + 1}>
        <Box width={seats[0]?.x ?? 0} />
        <Box gap={GAP}>{seats.map(cardOf)}</Box>
      </Box>
      <Box flexDirection="column" alignItems="center">
        <Text dimColor>{more || ' '}</Text>
        <Text> </Text>
        <Text italic dimColor>
          They see whether Claude is working, never what you write.
        </Text>
        <Text dimColor>← → pet, ↑ ↓ style, Space whole or face, Enter to take, Esc to leave</Text>
      </Box>
    </Box>
  )
}

export default Menu
