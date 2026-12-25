import type { Pet, Pose } from './pets/pet'

export type Run = { text: string; color?: string; backgroundColor?: string }

/** One terminal row out of two rows of pixels: a half block has the upper one's colour on the lower one's. */
export function rowOf(colors: Pet['colors'], upper: string, lower: string): Run[] {
  const runs: Run[] = []

  for (let i = 0; i < upper.length; i++) {
    const over = colors[upper[i] ?? '.']
    const under = colors[lower[i] ?? '.']
    const run: Run =
      over && under
        ? { text: '▀', color: over, backgroundColor: under }
        : over
          ? { text: '▀', color: over }
          : under
            ? { text: '▄', color: under }
            : { text: ' ' }
    const last = runs[runs.length - 1]

    // Equal neighbours make one run.
    if (last && last.text[0] === run.text && last.color === run.color && last.backgroundColor === run.backgroundColor) {
      last.text += run.text
    } else {
      runs.push(run)
    }
  }

  return runs
}

/** The whole pet, top to bottom; a later pose covers an earlier one. */
export function rowsOf(pet: Pet, poses: readonly Pose[]): Run[][] {
  const pose: Pose = Object.assign({}, ...poses)
  const pixels = pet.face.map((row, i) => pose[i] ?? row)

  return pixels.flatMap((row, i) => (i % 2 === 0 ? [rowOf(pet.colors, row, pixels[i + 1] ?? '')] : []))
}
