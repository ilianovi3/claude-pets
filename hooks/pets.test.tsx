import { expect, test } from 'claude-code/testing'

import { rowOf } from './draw'
import { BUSY, GLAD, HERE, HIDDEN, KEPT, KIND_NAMES, NAMES } from './locales/ru'
import { KINDS, PETS } from './pets'
import type { PetName } from './pets'
import { HEIGHT, WIDTH } from './pets/pet'

const CELL = {
  plugin: 'pets',
  component: 'BesidePrompt',
  surface: 'terminal',
  viewport: { columns: 140, rows: 40 },
  props: { maxColumns: 40, floatRows: 10, floatColumns: 40, isWorking: false, view: {} },
} as const
const ALL = Object.keys(PETS) as PetName[]

test('every pet is whole: its size, its colours, its words, its place in the picker', () => {
  expect(Object.values(KINDS).flat().sort()).toEqual([...ALL].sort())

  for (const name of ALL) {
    const { colors, face, left, right, shut, glad, work } = PETS[name]
    expect(face.length).toBe(HEIGHT)
    expect(work.length > 0).toBe(true)

    for (const pose of [left, right, shut, glad, ...work]) {
      expect(Object.keys(pose).filter(x => Number(x) >= HEIGHT)).toEqual([])
    }

    for (const row of [...face, ...[left, right, shut, glad, ...work].flatMap(x => Object.values(x))]) {
      expect(`${name} ${row} ${row.length}`).toBe(`${name} ${row} ${WIDTH}`)
      expect([...row].filter(x => x !== '.' && !colors[x])).toEqual([])
    }

    for (const word of [GLAD[name], BUSY[name] ?? '']) expect(word.length <= WIDTH).toBe(true)
  }

  // The engine's dialog takes two to four answers.
  expect(Object.keys(KINDS).length <= 4).toBe(true)
  expect(Object.values(KINDS).every(x => x.length <= 4)).toBe(true)
  const words = Object.values(NAMES).flatMap(x => x.map(y => y.toLowerCase()))
  expect(new Set(words).size).toBe(words.length)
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

test('/pet takes a name or asks, and keeps the choice', async ($, on) => {
  const kept: unknown[] = []
  let answers: string[] = []
  on('store.set', (_, e) => {
    kept.push(e.value)

    return { value: undefined }
  })
  on('tool.call', { tool: 'AskUserQuestion' }, (_, e) => {
    const answer = answers.shift()
    if (answer === undefined) return { deny: 'dismissed' }
    const question = (e as unknown as { questions: { question: string }[] }).questions[0]?.question ?? ''

    return { result: { questions: [], answers: { [question]: answer } } } as never
  })
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })
  const run = async (args: string) => (await $.command.run({ command: 'pet', args } as never)).text
  const isThere = async () => {
    const ui = await $.ui.mount(CELL)
    const found = await ui.find({ type: 'Client' })
    await ui.unmount()

    return (found?.props.props as { pet: string } | undefined)?.pet ?? 'off'
  }

  expect(await isThere()).toBe('red')

  for (const name of ALL) {
    for (const word of NAMES[name]) expect(await run(` ${word.toUpperCase()} `)).toBe(HERE(NAMES[name][0]))
    expect(await isThere()).toBe(name)
  }

  expect((await run('unicorn'))?.includes(NAMES.patrick[0].toLowerCase())).toBe(true)
  expect(await isThere()).toBe('claude')
  expect(await run(NAMES.off[0])).toBe(HIDDEN)
  expect(await isThere()).toBe('off')
  expect(await run('')).toBe(KEPT)
  answers = [KIND_NAMES.hares, NAMES.patrick[0]]
  expect(await run('')).toBe(HERE(NAMES.patrick[0]))
  answers = [KIND_NAMES.claude]
  expect(await run('')).toBe(HERE(NAMES.claude[0]))
  expect(kept.slice(-3)).toEqual(['off', 'patrick', 'claude'])
})
