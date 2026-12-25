import { expect, test } from 'claude-code/testing'

import { rowOf } from './draw'
import { seatsOf } from './menu'
import { ALL, PETS } from './pets'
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

test('every pet is whole: its size, its colours, its words, its card', () => {
  for (const name of ALL) {
    const { colors, face, left, right, shut, glad, work } = PETS[name]
    const poses = [left, right, shut, glad, ...work]
    expect(face.length).toBe(HEIGHT)
    expect(work.length > 0).toBe(true)
    expect(poses.flatMap(x => Object.keys(x)).filter(x => Number(x) >= HEIGHT)).toEqual([])

    for (const row of [...face, ...poses.flatMap(x => Object.values(x))]) {
      expect(`${name} ${row} ${row.length}`).toBe(`${name} ${row} ${WIDTH}`)
      expect([...row].filter(x => x !== '.' && !colors[x])).toEqual([])
    }

    const card = CARDS[name]
    // Inside a card of the menu there are 26 columns, over a pet's head 16.
    expect(card.about.length <= 26 && card.name.length <= 26).toBe(true)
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
    { text: '▀', color: '#111111', backgroundColor: '#222222' },
    { text: '▀', color: '#222222', backgroundColor: '#222222' },
  ])
  expect(rowOf(colors, '..', 'OO')).toEqual([{ text: '▄▄', color: '#111111' }])
})

test('it waits, sleeps after a minute, wakes when petted', async $ => {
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

test('it lives through a window that keeps changing its size', async $ => {
  const ui = await $.ui.mount({ ...CELL, props: { ...CELL.props, isWorking: true } })

  for (let i = 0; i < 60; i++) await ui.resize({ columns: WIDTH - (i % 5), rows: 8 - (i % 3), in: 'pet' })

  await ui.advance(120_000)
  expect((await ui.findAll({ type: 'Text', in: 'pet' })).length > 20).toBe(true)
  expect((await ui.findAll({ type: 'Text', in: 'pet', text: 'z' })).length).toBe(0)
  await ui.unmount()
})

test('with no room beside the prompt it stands over it; a narrow window has none', async ($, on) => {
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

test('the menu holds the chosen card at any width', () => {
  for (const columns of [30, 60, 100, 140, 400]) {
    for (let at = 0; at <= ALL.length; at++) {
      const seats = seatsOf(at, columns)
      const end = seats[seats.length - 1]
      expect(seats.some(x => x.choice === [...ALL, 'off'][at])).toBe(true)
      expect((end?.x ?? 0) + (end?.width ?? 0) <= columns).toBe(true)
    }
  }

  expect(seatsOf(0, 400).length).toBe(ALL.length + 1)
})

test('/pet opens the menu; the keys and the mouse take a pet, and it is kept', async ($, on) => {
  const kept: unknown[] = []
  const closed: string[] = []
  on('store.set', (_, e) => {
    kept.push(e.value)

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
  const isBold = async (text: string) => (await ui.findAll({ type: 'Text', in: 'menu', text })).some(x => x.props.bold === true)
  expect(await isBold('Red shiba')).toBe(true)

  await ui.key({ key: 'right', in: 'menu' })
  expect(await isBold('Black shiba')).toBe(true)
  await ui.key({ key: 'return', in: 'menu' })
  expect(kept).toEqual(['black'])
  expect(closed).toEqual(['pets'])

  // Left of the first card stands the last one, "no pet".
  await ui.key({ key: 'home', in: 'menu' })
  await ui.key({ key: 'left', in: 'menu' })
  await ui.key({ key: 'return', in: 'menu' })
  expect(kept).toEqual(['black', 'off'])

  // A click looks, the second one takes.
  await ui.key({ key: 'home', in: 'menu' })
  const dalmatian = seatsOf(0, 140).find(x => x.choice === 'dalmatian')
  await ui.pointer({ type: 'down', x: (dalmatian?.x ?? 0) + 3, y: 12, button: 'left', in: 'menu' })
  expect(await isBold('Dalmatian')).toBe(true)
  expect(kept.length).toBe(2)
  const again = seatsOf(2, 140).find(x => x.choice === 'dalmatian')
  await ui.pointer({ type: 'down', x: (again?.x ?? 0) + 3, y: 12, button: 'left', in: 'menu' })
  expect(kept).toEqual(['black', 'off', 'dalmatian'])
  await ui.unmount()
})

test('/pet takes a name', async ($, on) => {
  on('store.set', () => ({ value: undefined }))
  const run = async (args: string) => (await $.command.run({ command: 'pet', args } as never)).text
  expect(await run('patrick')).toBe('Patrick is here.')
  expect((await run('unicorn'))?.includes('Maine Coon')).toBe(true)
  expect((await run('off'))?.startsWith('No pet now')).toBe(true)
})
