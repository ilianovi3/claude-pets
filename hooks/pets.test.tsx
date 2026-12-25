import { expect, test } from 'claude-code/testing'

import { rowOf } from './draw'
import { seatsOf } from './menu'
import { ALL, KINDS, PETS, VIEWS } from './pets'
import { CARDS, petOf } from './pets/cards'
import { HEIGHT, WIDTH } from './pets/pet'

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
    expect(card.stats.every(x => x >= 0 && x <= 100)).toBe(true)
    for (const word of [card.name, ...card.words]) expect(petOf(` ${word.toUpperCase()} `)).toBe(name)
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

test('with no room beside the prompt it stands over it; a narrow window has none', async ($, on) => {
  on('env.get', () => ({ value: undefined }))
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })
  const tight = await $.ui.mount({ ...CELL, props: { ...CELL.props, maxColumns: 5 } })
  expect((await tight.findAll({ type: 'Box' })).some(x => x.props.anchor === 'above')).toBe(true)
  expect((await tight.findAll({ type: 'Text', in: 'pet' })).length > 20).toBe(true)
  await tight.unmount()

  const narrow = await $.ui.mount({ ...CELL, viewport: { columns: 50, rows: 40 }, props: { ...CELL.props, maxColumns: 0 } })
  expect((await narrow.find({ type: 'Text' }))?.text).toBe('engine')
  await narrow.unmount()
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

  expect(seatsOf(0, 200).length).toBe(cards.length)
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
  const top = Math.floor((39 - 19 - 5) / 2)
  const cardCount = Object.keys(KINDS).length + 1
  const rabbit = Object.keys(KINDS).indexOf('Rabbit')
  await click(cardCount - 1, 'Rabbit', top + 5)
  expect(await isFront('Lop rabbit')).toBe(true)
  await click(rabbit, 'Rabbit', top + 9)
  expect(await isFront('Patrick')).toBe(true)
  expect(kept.length).toBe(3)
  await click(rabbit, 'Rabbit', top + 5)
  expect(kept[3]).toBe('patrick')
  expect(views.every(x => x === 'whole')).toBe(true)

  // The space bar changes the view and changes it back, so does a click on it; it is kept with the pet.
  await press('space')
  await press('return')
  expect(views.at(-1)).toBe('face')
  await press('space')
  await click(rabbit, 'Rabbit', top + 1)
  await press('return')
  expect(views.at(-1)).toBe('face')
  await click(rabbit, 'Rabbit', top + 1)
  await press('return')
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
  expect(await run('patrick')).toBe('Patrick is here.')
  expect((await run('unicorn'))?.includes('Maine Coon')).toBe(true)
  expect(kept).toEqual(['chosen patrick'])
  await run('Maine Coon FACE')
  await run('whole')
  expect(kept.slice(1)).toEqual(['chosen maineCoon', 'view face', 'chosen maineCoon', 'view whole'])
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
  expect(await blocks()).toBe(0)
  terminal = 'WarpTerminal'
  expect((await blocks()) > 0).toBe(true)
})
