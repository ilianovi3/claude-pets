import type { ClientModule } from 'claude-code'

import { rowsOf } from './draw'
import { KINDS, PETS, VIEWS } from './pets'
import type { Kind, PetName, View } from './pets'
import type { Shuffle } from '../types'
import { CARDS, STATS } from './pets/cards'
import { MODES, isIdle, minutesOf, stepped, wordsOf } from './shuffle'
import type { Mode } from './shuffle'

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
/** The row a chosen card is raised by, one for "more", the shuffle, a blank one, and two lines of words. */
const AROUND = 6
/** The shuffle's row under the cards, from their top. */
const UNDER = 2
/** The row of a raised card that shows its styles: under the frame, the head line and the pet. */
const STYLES_ROW = 9
/** The row that shows the view, under the frame. */
const VIEW_ROW = 1
/** The sky over and under the cards: where, in shares of the free room, and what. */
const STARS = [
  [0.03, 0.7, '*'], [0.12, 0.2, '·'], [0.22, 0.55, '.'], [0.31, 0.1, '*'], [0.44, 0.8, "'"], [0.52, 0.3, '·'],
  [0.63, 0.65, '*'], [0.71, 0.15, '.'], [0.82, 0.5, "'"], [0.9, 0.85, '·'], [0.97, 0.35, '*'],
] as const

const MODE_WORDS: Record<Mode, string> = { off: 'off', any: 'any pet', styles: 'styles', favourites: '♥' }
/** The letters of the keys, and what the same keys type in a Russian layout. */
const FAVOURITE_KEYS = ['f', '\u0430']
const SHUFFLE_KEYS = ['s', '\u044b']
const VIEW_KEYS = ['v', '\u043c']

type Part = { x: number; text: string; does?: Mode | 'less' | 'more' | 'views' }

/** The shuffle's line, part by part, each with its first column: a click needs them. */
export function shuffleLine(minutes: string, favourites: number, views: boolean, columns: number): Part[] {
  const parts: Omit<Part, 'x'>[] = [
    { text: 'shuffle' },
    ...MODES.map(x => ({ text: x === 'favourites' ? `${MODE_WORDS[x]} ${favourites}` : MODE_WORDS[x], does: x })),
    { text: 'every' },
    { text: '▾', does: 'less' },
    { text: minutes },
    { text: '▴', does: 'more' },
    { text: `view switch ${views ? 'on' : 'off'}`, does: 'views' },
  ]
  let x = Math.max(0, Math.floor((columns - parts.reduce((sum, part) => sum + part.text.length + GAP, -GAP)) / 2))

  return parts.map(part => {
    const placed = { ...part, x }
    x += part.text.length + GAP

    return placed
  })
}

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

/** The card in front, the style each kind is turned to, the view of them all; the shuffle, and whether the keys are on its line. */
type Board = {
  at: number
  tick: number
  view: View
  styles: Partial<Record<Choice, number>>
  shuffle: Shuffle
  favourites: PetName[]
  isOnShuffle: boolean
  /** The digits of a number that is being typed. */
  typed: string
}
type Props = { chosen: PetName | 'off'; view: View; shuffle: Shuffle; favourites: PetName[]; isApple: boolean }
const minutesText = (board: Board) => (board.typed ? `${board.typed} min` : board.shuffle.minutes === 'random' ? 'random 1–60' : wordsOf(board.shuffle.minutes))
/** Changed in place, as the moods of `pet.tsx` are and for the same reason. */
const boards = new WeakMap<object, Board>()

const Menu: ClientModule<Props, number> = (props, surface) => {
  const { Box, Text } = surface.elements
  let board = boards.get(surface)

  if (!board) {
    const worn = CHOICES.find(x => x === props.chosen || stylesOf(x).some(y => y === props.chosen)) ?? 'off'
    const born: Board = {
      at: CHOICES.indexOf(worn),
      tick: 0,
      view: props.view,
      styles: { [worn]: Math.max(0, stylesOf(worn).findIndex(x => x === props.chosen)) },
      shuffle: props.shuffle,
      favourites: props.favourites,
      isOnShuffle: false,
      typed: '',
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
    const love = () => {
      const name = stylesOf(front())[born.styles[front()] ?? 0]
      if (!name) return
      born.favourites = born.favourites.includes(name) ? born.favourites.filter(x => x !== name) : [...born.favourites, name]
      surface.post({ favourites: born.favourites })
      redraw()
    }
    // Every change counts at once: Esc closes the menu and never comes here to ask.
    const mix = (next: Partial<Shuffle>, typed = '') => {
      born.typed = typed
      born.shuffle = { ...born.shuffle, ...next }
      surface.post({ shuffle: born.shuffle })
      redraw()
    }
    const step = (by: 1 | -1) => mix({ minutes: stepped(born.shuffle.minutes, by) })
    const mode = (by: number) => mix({ mode: MODES[(MODES.indexOf(born.shuffle.mode) + by + MODES.length) % MODES.length] ?? 'off' })
    const enter = (isOn: boolean) => {
      born.isOnShuffle = isOn
      born.typed = ''
      redraw()
    }
    const type = (text: string) => {
      const minutes = minutesOf(text)
      if (minutes !== undefined) mix({ minutes }, text)
      else if (text === '' || /^0?[.,]?0?$/.test(text)) {
        born.typed = text
        redraw()
      }
    }
    boards.set(surface, born)
    surface.every(TICK_MS, () => {
      if (!surface.isWindowFocused || surface.isMotionReduced) return
      born.tick++
      redraw()
    })
    surface.onKey(event => {
      const key = event.key.toLowerCase()

      if (born.isOnShuffle) {
        if (key === 'left') mode(-1)
        if (key === 'right') mode(1)
        if (key === 'up') step(1)
        if (key === 'down') step(-1)
        if (VIEW_KEYS.includes(key)) mix({ views: !born.shuffle.views })
        if (key === 'backspace') type(born.typed.slice(0, -1))
        if (/^[\d.,]$/.test(key)) type(born.typed + key)
        if (key === 'return' || SHUFFLE_KEYS.includes(key)) enter(false)

        return
      }

      if (SHUFFLE_KEYS.includes(key)) enter(true)
      if (FAVOURITE_KEYS.includes(key)) love()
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

      if (event.y === topOf(surface.rows) + heightOf(surface.rows) + UNDER) {
        const line = shuffleLine(minutesText(born), born.favourites.length, born.shuffle.views, surface.columns)
        const does = line.find(x => event.x >= x.x && event.x < x.x + x.text.length)?.does
        if (does === 'less') step(-1)
        else if (does === 'more') step(1)
        else if (does === 'views') mix({ views: !born.shuffle.views })
        else if (does) mix({ mode: does })

        return
      }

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

  const { at, tick, styles, view, shuffle, favourites, isOnShuffle } = board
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
            {favourites.includes(name) && <Text color="#E8798A">♥</Text>}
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

  const line = shuffleLine(minutesText(board), favourites.length, shuffle.views, surface.columns || 140)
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
      </Box>
      <Box gap={GAP}>
        <Box width={Math.max(0, (line[0]?.x ?? 0) - GAP)} />
        {line.map(part => {
          const isOn = part.does === shuffle.mode || (part.does === 'views' && shuffle.views) || (part.text === minutesText(board) && !isIdle(shuffle))

          return (
            <Text dimColor={!isOn && !(isOnShuffle && part.text === 'shuffle')} bold={isOnShuffle && isOn} underline={part.does === shuffle.mode}>
              {part.text}
            </Text>
          )
        })}
      </Box>
      <Box flexDirection="column" alignItems="center">
        <Text> </Text>
        <Text italic dimColor>
          They see whether Claude is working, never what you write.
        </Text>
        <Text dimColor>
          {isOnShuffle
            ? '← → any pet, its styles or ♥, ↑ ↓ minutes or type them: 7.5, V view switch, Enter to go back'
            : '← → pet, ↑ ↓ style, Space whole or face, F favourite, S shuffle, Enter to take, Esc to leave'}
        </Text>
      </Box>
    </Box>
  )
}

export default Menu
