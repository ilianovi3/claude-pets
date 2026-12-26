import { expect, mock, test } from 'claude-code/testing'

import { rowOf } from './draw'
import { ROOM, UNDER, actionsLine, dotsOf, seatsOf, shuffleLine } from './menu'
import { ALL, KINDS, PETS, VIEWS } from './pets'
import { CARDS, petOf } from './pets/cards'
import { HEIGHT, WIDTH } from './pets/pet'
import { FIRST, minutesOf, nextOf, readShuffle, shuffleOf, stepped, waitOf } from './shuffle'

const CELL = {
  plugin: 'pets',
  component: 'BesidePrompt',
  surface: 'terminal',
  viewport: { columns: 140, rows: 40 },
  props: { maxColumns: 40, floatRows: 10, floatColumns: 40, isWorking: false, view: {} },
} as const
const MENU = {
  plugin: 'pets',
  component: 'Pane',
  requestId: 'pets',
  surface: 'terminal',
  viewport: { columns: 140, rows: 40 },
  props: { title: 'Pets', isFocused: true, bodyColumns: 140, placement: 'full', scroll: { offset: 0, bodyRows: 39 }, view: {} },
} as const

test('every drawing has its size and its colours, whole and face', () => {
  for (const [view, name] of VIEWS.flatMap(x => ALL.map(y => [x, y] as const))) {
    const { colors, face, left, right, shut, glad, work, isFree } = PETS[view][name]
    const poses = [left, right, shut, glad, ...work]
    expect(face.length).toBe(HEIGHT)
    expect(work.length > 0).toBe(true)
    expect(poses.flatMap(x => Object.keys(x)).filter(x => Number(x) >= HEIGHT)).toEqual([])

    for (const row of [...face, ...poses.flatMap(x => Object.values(x))]) {
      expect(`${view} ${name} ${row} ${row.length}`).toBe(`${view} ${name} ${row} ${WIDTH}`)
      expect([...row].filter(x => x !== '.' && !colors[x])).toEqual([])
    }

    // The eyes keep rows of their own: a look aside covers a work frame there, and the two would mix.
    // A free one looks where its story goes, and has no look aside.
    if (isFree) expect([left, right]).toEqual([{}, {}])
    const looks = new Set([left, right].flatMap(x => Object.keys(x)))
    expect(work.flatMap(x => Object.keys(x)).filter(x => looks.has(x)).map(x => `${view} ${name} ${x}`)).toEqual([])
  }
})

test('every pet has its words and its card', () => {
  for (const name of ALL) {
    const card = CARDS[name]
    // Inside a card of the menu there are 24 columns, over a pet's head 16.
    expect(card.about.length <= 24 && card.name.length <= 24).toBe(true)
    expect(card.glad.length <= WIDTH && (card.busy ?? '').length <= WIDTH).toBe(true)
    for (const word of [name, card.name, ...card.words]) expect(petOf(` ${word.toUpperCase()} `)).toBe(name)
  }

  expect(petOf('off')).toBe('off')
  expect(petOf('unicorn')).toBe(undefined)
})

test('two pixels make a cell', () => {
  const colors = { O: '#111111', C: '#222222' }
  expect(rowOf(colors, '.OOC', '..CC')).toEqual([
    { text: ' ' },
    { text: '▀', color: '#111111' },
    { text: '▄', color: '#222222', backgroundColor: '#111111' },
    { text: ' ', backgroundColor: '#222222' },
  ])
  // macOS Terminal draws `▀` short of the top of the row: there is none for it.
  expect(rowOf(colors, '.OOC', '..CC', true)[1]).toEqual({ text: '▄', color: '#111111', inverse: true })
  expect(rowOf(colors, '..', 'OO')).toEqual([{ text: '▄▄', color: '#111111' }])
})

test('it waits, sleeps after a minute, wakes when petted', async ($, on) => {
  on('env.get', () => ({ value: undefined }))
  const ui = await $.ui.mount(CELL)
  const says = async (text: string) => (await ui.findAll({ type: 'Text', in: 'pet', text })).length > 0

  expect(await says('z')).toBe(false)
  await ui.advance(62_000)
  expect(await says('z')).toBe(true)
  await ui.pointer({ type: 'down', x: 8, y: 4, button: 'left', in: 'pet' })
  expect(await says('<3')).toBe(true)
  await ui.advance(3_000)
  expect(await says('<3')).toBe(false)
  expect(await says('z')).toBe(false)
  await ui.unmount()
})

test('it lives through a window that keeps changing its size', async ($, on) => {
  on('env.get', () => ({ value: undefined }))
  const ui = await $.ui.mount({ ...CELL, props: { ...CELL.props, isWorking: true } })

  for (let i = 0; i < 60; i++) await ui.resize({ columns: WIDTH - (i % 5), rows: 8 - (i % 3), in: 'pet' })

  await ui.advance(120_000)
  expect((await ui.findAll({ type: 'Text', in: 'pet' })).length > 20).toBe(true)
  expect((await ui.findAll({ type: 'Text', in: 'pet', text: 'z' })).length).toBe(0)
  await ui.unmount()
})

test('a window that changes its size has no colour of the pet in it until it settles', async ($, on) => {
  on('env.get', () => ({ value: undefined }))
  // A mounted drawing keeps its viewport; without one the width is `floatColumns`, which a redraw can change.
  const ui = await $.ui.mount({ ...CELL, viewport: undefined })
  const painted = async () => (await ui.findAll({ type: 'Text', in: 'pet' })).filter(x => x.props.backgroundColor || x.props.color).length

  expect(await painted()).toBeGreaterThan(5)
  for (let i = 1; i <= 12; i++) {
    await ui.redraw({ ...CELL.props, floatColumns: CELL.props.floatColumns - i })
    expect(await painted()).toBe(0)
    await ui.advance(100)
  }
  await ui.advance(300)
  expect(await painted()).toBeGreaterThan(5)
  await ui.unmount()
})

test('with no room beside the prompt there is no pet: it would stand on the conversation', async ($, on) => {
  on('env.get', () => ({ value: undefined }))
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })
  for (const maxColumns of [0, 5, WIDTH + 1]) {
    const tight = await $.ui.mount({ ...CELL, viewport: { columns: 78, rows: 40 }, props: { ...CELL.props, maxColumns } })
    expect((await tight.find({ type: 'Text' }))?.text).toBe('engine')
    await tight.unmount()
  }
})

test('the menu holds the card in front at any width', () => {
  const cards = [...Object.keys(KINDS), 'off']

  for (const columns of [30, 60, 100, 140, 400]) {
    for (let at = 0; at < cards.length; at++) {
      const seats = seatsOf(at, columns)
      const end = seats[seats.length - 1]
      expect(seats.some(x => x.choice === cards[at])).toBe(true)
      expect((end?.x ?? 0) + (end?.width ?? 0) <= columns).toBe(true)
    }
  }

  expect(seatsOf(0, 400).length).toBe(cards.length)
  // The dots of a kind stay on one line of its card.
  for (const { length } of Object.values(KINDS)) {
    const dots = dotsOf(length - 1, length, true)
    expect(dots.length <= ROOM).toBe(true)
    expect(dots.replace(/[^●○]/g, '').length).toBe(length > 1 ? length : 0)
  }
  // Every pet stands on one card, once.
  expect(Object.values(KINDS).flat().sort()).toEqual([...ALL].sort())
})

test('/pet opens the menu; the keys and the mouse take a pet and its style', async ($, on) => {
  on('env.get', () => ({ value: undefined }))
  const kept: unknown[] = []
  const closed: string[] = []
  const views: unknown[] = []
  on('store.set', (_, e) => {
    ;(e.key === 'view' ? views : kept).push(e.value)

    return { value: undefined }
  })
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('ui.close', (_, e) => {
    closed.push(e.id)

    return { value: undefined }
  })
  on('ui.message', () => ({}))

  expect((await $.command.run({ command: 'pet', args: '' } as never)).text).toBe(undefined)
  const ui = await $.ui.mount(MENU)
  await ui.resize({ columns: 140, rows: 39, in: 'menu' })
  const press = (key: string) => ui.key({ key, in: 'menu' } as never)
  const click = (at: number, choice: string, y: number) =>
    ui.pointer({ type: 'down', x: (seatsOf(at, 140).find(x => x.choice === choice)?.x ?? 0) + 3, y, button: 'left', in: 'menu' })
  const isFront = async (text: string) => (await ui.findAll({ type: 'Text', in: 'menu', text })).some(x => x.props.bold === true)
  // Before anything is taken it is Claude.
  expect(await isFront('Claude')).toBe(true)
  await press('right')
  expect(await isFront('Red shiba')).toBe(true)

  // Down goes through the styles and comes round.
  for (const name of ['Black shiba', 'Dalmatian', 'Red shiba', 'Black shiba']) {
    await press('down')
    expect(await isFront(name)).toBe(true)
  }
  await press('return')
  expect(kept).toEqual(['black'])
  expect(closed).toEqual(['pets'])

  // Another kind, a style back from the first; the dog keeps the style it was left with.
  await press('right')
  expect(await isFront('Maine Coon')).toBe(true)
  await press('up')
  await press('return')
  await press('left')
  expect(await isFront('Black shiba')).toBe(true)

  // Left of the dog stands Claude, the first card, and left of that the last one, "no pet": it has no styles.
  await press('left')
  expect(await isFront('Claude')).toBe(true)
  await press('left')
  await press('down')
  await press('return')
  expect(kept).toEqual(['black', KINDS.Cat.at(-1), 'off'])

  // A click brings a card to the front, one on the dots turns the style, one on the pet takes it.
  const top = Math.floor((39 - 13 - 5) / 2)
  const doing = (view: 'whole' | 'face', does: string) =>
    ui.pointer({ type: 'down', x: actionsLine(view, FIRST, 0, 140).find(x => x.does === does)?.x ?? 0, y: top + 13 + UNDER, button: 'left', in: 'menu' })
  const cardCount = Object.keys(KINDS).length + 1
  const rabbit = Object.keys(KINDS).indexOf('Rabbit')
  const kinds = Object.keys(KINDS) as (keyof typeof KINDS)[]
  for (let at = cardCount - 1; at > kinds.indexOf('Capybara'); at--) await click(at, kinds[at - 1] ?? 'off', top + 5)
  expect(await isFront('Capybara')).toBe(true)
  await click(Object.keys(KINDS).indexOf('Capybara'), 'Rabbit', top + 5)
  expect(await isFront('Lop rabbit')).toBe(true)
  await click(rabbit, 'Rabbit', top + 9)
  expect(await isFront('Petryk')).toBe(true)
  expect(kept.length).toBe(3)
  await click(rabbit, 'Rabbit', top + 5)
  expect(kept[3]).toBe('patrick')
  expect(views.every(x => x === 'whole')).toBe(true)

  // The space bar changes the view and changes it back, so does a click on it; it is kept with the pet.
  await press('space')
  await press('return')
  expect(views.at(-1)).toBe('face')
  await press('space')
  await doing('whole', 'look')
  await press('return')
  expect(views.at(-1)).toBe('face')
  await doing('face', 'look')
  await doing('whole', 'take')
  expect(views.at(-1)).toBe('whole')
  await ui.unmount()
})

test('the menu opens on the pet that is there', async ($, on) => {
  on('env.get', () => ({ value: undefined }))
  on('store.set', () => ({ value: undefined }))
  await $.command.run({ command: 'pet', args: 'ragdoll' } as never)
  const ui = await $.ui.mount(MENU)
  await ui.resize({ columns: 140, rows: 39, in: 'menu' })
  expect((await ui.findAll({ type: 'Text', in: 'menu', text: 'Ragdoll' })).some(x => x.props.bold === true)).toBe(true)
  await ui.unmount()
})

test('/pet takes a name and a view', async ($, on) => {
  const kept: string[] = []
  on('store.set', (_, e) => {
    kept.push(`${e.key} ${String(e.value)}`)

    return { value: undefined }
  })
  const run = async (args: string) => (await $.command.run({ command: 'pet', args } as never)).text
  expect(await run('petryk')).toBe('Petryk is here.')
  // The name it had before 2.13.1.
  expect(await run('patrick')).toBe('Petryk is here.')
  expect((await run('unicorn'))?.includes('Maine Coon')).toBe(true)
  expect(kept).toEqual(['chosen patrick', 'chosen patrick'])
  await run('Maine Coon FACE')
  await run('whole')
  expect(kept.slice(2)).toEqual(['chosen maineCoon', 'view face', 'chosen maineCoon', 'view whole'])
  expect((await run('off'))?.startsWith('No pet now')).toBe(true)
})

test('macOS Terminal gets no upper half blocks, others do', async ($, on) => {
  let terminal = 'Apple_Terminal'
  on('env.get', () => ({ value: terminal }))
  const blocks = async () => {
    const ui = await $.ui.mount(CELL)
    const found = (await ui.findAll({ type: 'Text', in: 'pet' })).filter(x => x.text.includes('▀'))
    await ui.unmount()

    return found.length
  }
  // Claude has no such block in its drawing, a dog has.
  on('store.set', () => ({ value: undefined }))
  await $.command.run({ command: 'pet', args: 'red' } as never)
  expect(await blocks()).toBe(0)
  terminal = 'WarpTerminal'
  expect((await blocks()) > 0).toBe(true)
})

test('the shuffle takes another pet from the right ones', () => {
  for (let i = 0; i < 50; i++) {
    const any = nextOf('any', 'red', [])
    expect(any !== undefined && any !== 'red').toBe(true)
    expect(['black', 'dalmatian']).toContain(nextOf('styles', 'red', []))
    expect(['persian', 'claude']).toContain(nextOf('favourites', 'red', ['red', 'persian', 'claude']))
    const wait = waitOf('random') / 60_000
    expect(wait >= 1 && wait <= 60).toBe(true)
  }

  // One of a kind has nothing to change to, and neither has an empty list.
  expect(nextOf('styles', 'elephant', [])).toBe(undefined)
  expect(nextOf('favourites', 'red', [])).toBe(undefined)
  expect(nextOf('off', 'red', ['persian'])).toBe(undefined)
})

test('minutes are whole, broken, by five or by chance', () => {
  expect(['7', '7.5', '0,5', '.5', '0.01', '9999'].map(minutesOf)).toEqual([7, 7.5, 0.5, 0.5, 0.1, 1440])
  expect(['', '0', '-5', '1e3', 'ten', '1.2.3'].map(minutesOf)).toEqual(Array(6).fill(undefined))

  const up: unknown[] = []
  for (let x = stepped('random', 1); up.length < 4; x = stepped(x, 1)) up.push(x)
  expect(up).toEqual([1, 5, 10, 15])
  const down: unknown[] = []
  for (let x = stepped(12.5, -1); down.length < 5; x = stepped(x, -1)) down.push(x)
  expect(down).toEqual([10, 5, 1, 'random', 'random'])

  const now = { mode: 'off', minutes: 15, views: false } as const
  expect(shuffleOf(['fav', 'random'], now)).toEqual({ mode: 'favourites', minutes: 'random', views: false })
  expect(shuffleOf(['2.5'], now)).toEqual({ mode: 'any', minutes: 2.5, views: false })
  expect(shuffleOf(['views', '5'], now)).toEqual({ mode: 'off', minutes: 5, views: true })
  expect(shuffleOf(['any', 'views', 'on'], now)).toEqual({ mode: 'any', minutes: 15, views: true })
  expect(shuffleOf(['views', 'off'], { ...now, mode: 'any', views: true })).toEqual({ mode: 'any', minutes: 15, views: false })
  expect(shuffleOf(['off'], { ...now, mode: 'any', views: true })).toEqual(now)
  expect(shuffleOf(['constructor'], now)).toBe(undefined)
  expect(readShuffle({ mode: 'any', minutes: Infinity })).toBe(undefined)
  expect(readShuffle({ mode: 'styles', minutes: 7.5 })).toEqual({ mode: 'styles', minutes: 7.5, views: false })
})

test('the pet changes when its minutes are over, and the store keeps the one that was taken', async ($, on) => {
  const clock = mock.clock(on)
  const kept: string[] = []
  on('env.get', () => ({ value: undefined }))
  on('store.set', (_, e) => {
    kept.push(`${e.key} ${JSON.stringify(e.value)}`)

    return { value: undefined }
  })
  const run = async (args: string) => (await $.command.run({ command: 'pet', args } as never)).text
  const told = async () => (await run('fav'))?.replace('Favourites: ', '')

  await run('persian')
  await run('fav persian')
  await run('fav red')
  expect(await run('shuffle fav 2.5')).toBe('Shuffle: one of your favourites (2), every 2.5 min.')
  expect(kept.at(-1)).toBe('shuffle {"mode":"favourites","minutes":2.5,"views":false}')
  const before = kept.length

  // Two favourites change places, each after two and a half minutes. "/pet fav" names the one that is there.
  await clock.advance(149_000)
  expect(await told()).toBe('Red shiba.')
  await run('fav')
  await clock.advance(2_000)
  expect(await told()).toBe('Persian.')
  await run('fav')
  expect(kept.slice(before).some(x => x.startsWith('chosen'))).toBe(false)

  expect(await run('shuffle off')).toBe('Shuffle is off.')
  await clock.advance(3_600_000)
  expect(await told()).toBe('Persian.')
  expect((await run('shuffle banana'))?.startsWith('Try ')).toBe(true)
})

test('/pet next does not wait for the minutes, and the wait starts anew', async ($, on) => {
  const clock = mock.clock(on)
  const kept: string[] = []
  on('env.get', () => ({ value: undefined }))
  on('store.set', (_, e) => {
    kept.push(e.key)

    return { value: undefined }
  })
  const run = async (args: string) => (await $.command.run({ command: 'pet', args } as never)).text

  await run('persian')
  await run('fav persian')
  await run('fav red')
  await run('shuffle fav 5')
  kept.length = 0
  await clock.advance(240_000)
  expect(await run('next')).toBe('Red shiba is here.')
  // The old wait would be over by now, the new one is not.
  await clock.advance(240_000)
  expect(await run('fav')).toBe('Favourites: Persian.')
  await run('fav')
  await clock.advance(61_000)
  expect(await run('next')).toBe('Red shiba is here.')
  // The pet a person took is still the one the store keeps.
  expect(kept.includes('chosen')).toBe(false)

  await run('elephant')
  await run('shuffle styles')
  expect(await run('next')).toBe('There is no other one to change to yet.')
  await run('shuffle off')
  expect(await run('next')).toBe('Shuffle is off, so there is no next pet. Try /pet shuffle any.')
  await run('shuffle views on')
  expect(await run('next')).toBe('The face view is here.')
  await run('off')
  expect(await run('next')).toBe('There is no pet now, take one first.')
})

test('whole and face take turns, with the shuffle or without it', async ($, on) => {
  const clock = mock.clock(on)
  on('env.get', () => ({ value: undefined }))
  const kept: string[] = []
  on('store.set', (_, e) => {
    kept.push(e.key)

    return { value: undefined }
  })
  const run = async (args: string) => (await $.command.run({ command: 'pet', args } as never)).text
  const drawn = async () => {
    const ui = await $.ui.mount(CELL)
    const text = JSON.stringify((await ui.findAll({ type: 'Text', in: 'pet' })).map(x => [x.text, x.props.color]))
    await ui.unmount()

    return text
  }

  await run('persian whole')
  const whole = await drawn()
  await run('shuffle off')
  expect(await run('shuffle views 1')).toBe('Whole and face take turns, every 1 min.')
  kept.length = 0
  await clock.advance(61_000)
  const face = await drawn()
  expect(face === whole).toBe(false)
  await clock.advance(60_000)
  expect(await drawn()).toBe(whole)
  expect(kept).toEqual([])
  await run('shuffle off')
  await clock.advance(600_000)
  expect(await drawn()).toBe(whole)
})

test('the menu: a heart, the shuffle by keys, by digits and by mouse', async ($, on) => {
  mock.clock(on)
  on('env.get', () => ({ value: undefined }))
  const kept: Record<string, unknown> = {}
  on('store.set', (_, e) => {
    kept[e.key] = e.value

    return { value: undefined }
  })
  on('ui.message', () => ({}))
  const ui = await $.ui.mount(MENU)
  await ui.resize({ columns: 140, rows: 39, in: 'menu' })
  const press = async (...keys: string[]) => {
    for (const key of keys) await ui.key({ key, in: 'menu' } as never)
  }

  await press('f', 'down', 'f')
  expect(kept.favourites).toEqual(['claude', 'cowboy'])
  expect((await ui.findAll({ type: 'Text', in: 'menu', text: '♥' })).filter(x => x.text === '♥').length).toBe(1)
  // The same key in a Russian layout.
  await press('\u0430')
  expect(kept.favourites).toEqual(['claude'])

  // It is on from the start: another style, five minutes.
  await press('s', 'up')
  expect(kept.shuffle).toEqual({ mode: 'styles', minutes: 10, views: false })
  await press('7', '.', '5')
  expect(kept.shuffle).toEqual({ mode: 'styles', minutes: 7.5, views: false })
  await press('backspace', 'backspace', 'backspace', '0', ',', '5')
  expect(kept.shuffle).toEqual({ mode: 'styles', minutes: 0.5, views: false })
  await press('down', 'right', 'v')
  expect(kept.shuffle).toEqual({ mode: 'favourites', minutes: 'random', views: true })

  // Back on the cards the arrows turn them again.
  await press('return', 'right')
  expect((await ui.findAll({ type: 'Text', in: 'menu', text: 'Red shiba' })).some(x => x.props.bold === true)).toBe(true)

  const line = shuffleLine('random 1–60', 1, true, 140)
  const y = Math.floor((39 - 13 - 5) / 2) + 13 + UNDER
  const open = actionsLine('whole', { mode: 'favourites', minutes: 'random', views: true }, 1, 140).find(x => x.does === 'shuffle')
  await ui.pointer({ type: 'down', x: open?.x ?? 0, y, button: 'left', in: 'menu' })
  await ui.pointer({ type: 'down', x: line.find(x => x.does === 'styles')?.x ?? 0, y, button: 'left', in: 'menu' })
  await ui.pointer({ type: 'down', x: line.find(x => x.does === 'more')?.x ?? 0, y, button: 'left', in: 'menu' })
  expect(kept.shuffle).toEqual({ mode: 'styles', minutes: 1, views: true })
  // The longest line fits a terminal of 80 columns.
  for (const parts of [shuffleLine('random 1–60', 28, false, 80), actionsLine('face', { mode: 'favourites', minutes: 'random', views: true }, 28, 80)]) {
    const last = parts.at(-1)
    expect((last?.x ?? 0) + (last?.text.length ?? 0) <= 80).toBe(true)
  }
  await ui.unmount()
})
