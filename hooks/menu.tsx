import type { ClientModule } from 'claude-code'

import { rowsOf } from './draw'
import { KINDS, PETS, VIEWS } from './pets'
import type { Kind, PetName, View } from './pets'
import type { Shuffle } from '../types'
import { CARDS } from './pets/cards'
import { MODES, isIdle, minutesOf, stepped, wordsOf } from './shuffle'
import type { Mode } from './shuffle'

type Choice = Kind | 'off'

const CHOICES: readonly Choice[] = [...(Object.keys(KINDS) as Kind[]), 'off']
const CARD = 28
/** What a card holds in a row: without its frame and the padding. */
export const ROOM = CARD - 4
const NO_PET = 13
const GAP = 2
const TICK_MS = 600
/** The card's rows: the frame, the marks, the pet, its styles, two lines of words. */
const HEIGHT = 13
/** The row a chosen card is raised by, one for "more", a blank one, the actions, and the keys of the shuffle. */
const AROUND = 5
/** The row of the actions under the cards, from their foot. */
export const UNDER = 3
/** The row of a raised card that shows its styles: under the frame, the marks and the pet. */
const STYLES_ROW = 9
/** The sky over and under the cards: where, in shares of the free room, and what. */
const STARS = [
  [0.03, 0.7, '*'], [0.12, 0.2, '·'], [0.22, 0.55, '.'], [0.31, 0.1, '*'], [0.44, 0.8, "'"], [0.52, 0.3, '·'],
  [0.63, 0.65, '*'], [0.71, 0.15, '.'], [0.82, 0.5, "'"], [0.9, 0.85, '·'], [0.97, 0.35, '*'],
] as const

const modeWords = (mode: Mode, favourites: number) => ({ off: 'off', any: 'any pet', styles: 'styles', favourites: `♥ ${favourites}` })[mode]
const minutesWords = ({ minutes }: Shuffle) => (minutes === 'random' ? 'random 1–60' : wordsOf(minutes))
/** The letters of the keys, and what the same keys type in a Russian layout. */
const FAVOURITE_KEYS = ['f', '\u0430']
const SHUFFLE_KEYS = ['s', '\u044b']
const VIEW_KEYS = ['v', '\u043c']

type Does = Mode | 'less' | 'more' | 'views' | 'take' | 'look' | 'love' | 'shuffle'
type Part = { x: number; text: string; does?: Does }

/** Parts of a line in the middle of the window, each with its first column: a click needs them. */
function placed(parts: readonly Omit<Part, 'x'>[], columns: number): Part[] {
  let x = Math.max(0, Math.floor((columns - parts.reduce((sum, part) => sum + part.text.length + GAP, -GAP)) / 2))

  return parts.map(part => {
    const seat = { ...part, x }
    x += part.text.length + GAP

    return seat
  })
}

/** What can be done with the card in front, each with its key. */
export function actionsLine(view: View, shuffle: Shuffle, favourites: number, columns: number): Part[] {
  const what = [shuffle.mode !== 'off' && modeWords(shuffle.mode, favourites), shuffle.views && 'view'].filter(Boolean).join(' + ')

  return placed(
    [
      { text: 'Enter take', does: 'take' },
      { text: view === 'whole' ? 'Space face' : 'Space whole', does: 'look' },
      { text: 'F favourite', does: 'love' },
      { text: `S shuffle: ${what ? `${what}, ${minutesWords(shuffle)}` : 'off'}`, does: 'shuffle' },
    ],
    columns,
  )
}

/** The shuffle's line, part by part, each with its first column: a click needs them. */
export function shuffleLine(minutes: string, favourites: number, views: boolean, columns: number): Part[] {
  const parts: Omit<Part, 'x'>[] = [
    { text: 'shuffle', does: 'shuffle' },
    ...MODES.map(x => ({ text: modeWords(x, favourites), does: x })),
    { text: '▾', does: 'less' },
    { text: minutes },
    { text: '▴', does: 'more' },
    { text: `view switch ${views ? 'on' : 'off'}`, does: 'views' },
  ]

  return placed(parts, columns)
}

/** A dot for each style, arrows round them on the card in front; close together when the card is too narrow for gaps. */
export function dotsOf(style: number, count: number, isAt: boolean): string {
  if (count < 2) return ' '
  const dots = Array.from({ length: count }, (_, i) => (i === style ? '●' : '○'))
  const line = (between: string) => (isAt ? `↑ ${dots.join(between)} ↓` : dots.join(between))

  return line(' ').length > ROOM ? line('') : line(' ')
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
const topOf = (rows: number) => Math.max(0, Math.floor((rows - HEIGHT - AROUND) / 2))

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
const minutesText = (board: Board) => (board.typed ? `${board.typed} min` : minutesWords(board.shuffle))
/** The one line under the cards: the actions, or the shuffle's own when its key was pressed. */
const lineOf = (board: Board, columns: number) =>
  board.isOnShuffle
    ? shuffleLine(minutesText(board), board.favourites.length, board.shuffle.views, columns)
    : actionsLine(board.view, board.shuffle, board.favourites.length, columns)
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

      if (event.y === topOf(surface.rows) + HEIGHT + UNDER) {
        const does = lineOf(born, surface.columns).find(x => event.x >= x.x && event.x < x.x + x.text.length)?.does
        if (does === 'take') take()
        else if (does === 'look') look()
        else if (does === 'love') love()
        else if (does === 'shuffle') enter(!born.isOnShuffle)
        else if (does === 'less') step(-1)
        else if (does === 'more') step(1)
        else if (does === 'views') mix({ views: !born.shuffle.views })
        else if (does) mix({ mode: does })

        return
      }

      const seat = seatsOf(born.at, surface.columns).find(x => event.x >= x.x && event.x < x.x + x.width)
      if (!seat) return
      // The first click brings a card to the front, the second takes it; one on its dots turns the style.
      if (seat.choice !== front()) go(CHOICES.indexOf(seat.choice))
      else if (event.y === topOf(surface.rows) + STYLES_ROW && stylesOf(seat.choice).length > 1) turn(1)
      else take()
    })
    board = born
  }

  const { at, tick, styles, view, shuffle, favourites, isOnShuffle } = board
  const top = topOf(surface.rows)
  const seats = seatsOf(at, surface.columns || 140)

  const cardOf = ({ choice, width }: Seat) => {
    const isAt = choice === CHOICES[at]
    const frame = { width, height: HEIGHT, borderStyle: 'round', borderColor: isAt ? 'text' : 'inactive', borderDimColor: !isAt, marginTop: isAt ? 0 : 1 }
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

    return (
      <Box {...frame} flexDirection="column" paddingX={1}>
        <Box gap={1}>
          <Text>{name === props.chosen ? '★' : ' '}</Text>
          {favourites.includes(name) && <Text color="#E8798A">♥</Text>}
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
          <Text dimColor={!isAt}>{dotsOf(style, all.length, isAt)}</Text>
          <Text bold={isAt} dimColor={!isAt}>
            {card.name}
          </Text>
          <Text dimColor>{isAt ? card.about : ' '}</Text>
        </Box>
      </Box>
    )
  }

  const first = CHOICES.indexOf(seats[0]?.choice ?? 'off')
  const last = first + seats.length
  const more = [first > 0 && `‹ ${first} more`, last < CHOICES.length && `${CHOICES.length - last} more ›`].filter(Boolean).join('   ')

  const line = lineOf(board, surface.columns || 140)
  const under = top + HEIGHT + AROUND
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
      <Box height={HEIGHT + 1}>
        <Box width={seats[0]?.x ?? 0} />
        <Box gap={GAP}>{seats.map(cardOf)}</Box>
      </Box>
      <Box flexDirection="column" alignItems="center">
        <Text dimColor>{more || ' '}</Text>
        <Text> </Text>
      </Box>
      <Box gap={GAP}>
        <Box width={Math.max(0, (line[0]?.x ?? 0) - GAP)} />
        {line.map(part => {
          const isOn = part.does === shuffle.mode || (part.does === 'views' && shuffle.views) || (part.text === minutesText(board) && !isIdle(shuffle))

          // The key first, brighter than what it does.
          const [key, ...words] = part.text.split(' ')

          return isOnShuffle ? (
            <Text dimColor={!isOn} bold={isOn} underline={part.does === shuffle.mode}>
              {part.text}
            </Text>
          ) : (
            <Text>
              <Text bold>{key}</Text>
              <Text dimColor>{` ${words.join(' ')}`}</Text>
            </Text>
          )
        })}
      </Box>
      <Box flexDirection="column" alignItems="center">
        <Text dimColor>{isOnShuffle ? '← → what, ↑ ↓ minutes or type them, V view switch, Enter done' : ' '}</Text>
      </Box>
    </Box>
  )
}

export default Menu
