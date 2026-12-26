import type { ClientModule } from 'claude-code'

import { rowsOf } from './draw'
import { PETS } from './pets'
import type { PetName, View } from './pets'
import { CARDS } from './pets/cards'
import { WIDTH } from './pets/pet'
import type { Pose } from './pets/pet'

type Mood = { tick: number; isWorking: boolean; restedAt: number; doneAt: number; pettedAt: number; columns: number; settling?: () => void }

const TICK_MS = 600
/** How long a window keeps its width before the pet is back in it. */
const SETTLED_MS = 300
const NEVER = -1000
/** In ticks: 4 s of joy, 2.4 s of a petting, asleep after a minute. */
const JOY = 7
const PETTED = 4
const ASLEEP = 100

/**
 * The mood of each drawing, changed in place. Drawing itself never calls `setState`: a drawing that asks for another on
 * each call is taken for a loop and removed, and a window being resized calls it many times in a row.
 */
const moods = new WeakMap<object, Mood>()

const Drawn: ClientModule<{ isWorking: boolean; pet: PetName; view: View; isApple: boolean; columns: number }, number> = (props, surface) => {
  const { Box, Text } = surface.elements
  const redraw = () => surface.setState((surface.state ?? 0) + 1)
  let mood = moods.get(surface)

  if (!mood) {
    const born: Mood = { tick: 0, isWorking: props.isWorking, restedAt: 0, doneAt: NEVER, pettedAt: NEVER, columns: props.columns }
    moods.set(surface, born)
    surface.every(TICK_MS, () => {
      // Nobody looks: the pet keeps its pose and costs no redraw.
      if (!surface.isWindowFocused) return
      born.tick++
      redraw()
    })
    surface.onPointer(event => {
      if (event.type !== 'down') return
      born.pettedAt = born.restedAt = born.tick
      redraw()
    })
    mood = born
  }

  if (mood.isWorking !== props.isWorking) {
    mood.isWorking = props.isWorking
    mood.restedAt = mood.tick
    mood.doneAt = props.isWorking ? NEVER : mood.tick
  }

  // A window being dragged is already narrower than the frame drawn for it. The pet at its right edge runs over the last
  // row, the terminal scrolls and fills the new row with the pet's colour. So the pet steps out until the width is kept.
  if (mood.columns !== props.columns) {
    const moved = mood
    moved.columns = props.columns
    moved.settling?.()
    const stop = surface.every(SETTLED_MS, () => {
      stop()
      moved.settling = undefined
      redraw()
    })
    moved.settling = stop
  }
  if (mood.settling) return <Text> </Text>

  const pet = PETS[props.view][props.pet]
  const { tick } = mood
  const isStill = surface.isMotionReduced
  const isPetted = tick - mood.pettedAt < PETTED
  const isGlad = isPetted || tick - mood.doneAt < JOY
  const isAsleep = !props.isWorking && !isGlad && tick - mood.restedAt >= ASLEEP
  const isBusy = props.isWorking && !isGlad
  const isBlinking = !isStill && tick % 9 === 8

  const poses: Pose[] = []
  if (isBusy && !isStill) {
    poses.push(pet.work[tick % pet.work.length] ?? {})
    if (!pet.isFree) poses.push([pet.left, {}, pet.right][Math.floor(tick / 3) % 3] ?? {})
  }
  if (isGlad) poses.push(pet.glad)
  else if (isAsleep || (isBlinking && !(isBusy && pet.isFree))) poses.push(pet.shut)

  const word = isPetted ? '<3' : isGlad ? CARDS[props.pet].glad : isAsleep ? (tick % 2 ? 'z' : 'z Z') : isBusy ? (CARDS[props.pet].busy ?? '') : ''

  return (
    <Box flexDirection="column">
      <Text dimColor>{word.padStart(Math.ceil((WIDTH + word.length) / 2)).padEnd(WIDTH)}</Text>
      {rowsOf(pet, poses, props.isApple).map(row => (
        <Text>
          {row.map(run => (
            <Text color={run.color} backgroundColor={run.backgroundColor} inverse={run.inverse}>
              {run.text}
            </Text>
          ))}
        </Text>
      ))}
    </Box>
  )
}

export default Drawn
