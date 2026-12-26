import type { Pet, Pose } from './pets/pet'

export type Run = { text: string; color?: string; backgroundColor?: string; inverse?: true }

/**
 * One terminal row out of two rows of pixels: a lower half block has the lower pixel's colour on the upper one's.
 *
 * macOS Terminal draws `▀` short of the top of its row and `▄` in its place, so the upper pixel is a background wherever
 * it can be. Over nothing it cannot: there `isApple` asks for `▄` cut out of the colour by `inverse`. Other terminals
 * keep `▀`, since `inverse` paints a flat colour where a window is see-through or has a gradient.
 */
export function rowOf(colors: Pet['colors'], upper: string, lower: string, isApple = false): Run[] {
  const runs: Run[] = []

  for (let i = 0; i < upper.length; i++) {
    const over = colors[upper[i] ?? '.']
    const under = colors[lower[i] ?? '.']
    const run: Run =
      over && over === under
        ? { text: ' ', backgroundColor: over }
        : over && under
          ? { text: '▄', color: under, backgroundColor: over }
          : under
            ? { text: '▄', color: under }
            : over && isApple
              ? { text: '▄', color: over, inverse: true }
              : over
                ? { text: '▀', color: over }
                : { text: ' ' }
    const last = runs[runs.length - 1]

    // Equal neighbours make one run.
    if (
      last &&
      last.text[0] === run.text &&
      last.color === run.color &&
      last.backgroundColor === run.backgroundColor &&
      last.inverse === run.inverse
    ) {
      last.text += run.text
    } else {
      runs.push(run)
    }
  }

  return runs
}

/** The whole pet, top to bottom; a later pose covers an earlier one. */
export function rowsOf(pet: Pet, poses: readonly Pose[], isApple: boolean): Run[][] {
  const pose: Pose = Object.assign({}, ...poses)
  const pixels = pet.face.map((row, i) => pose[i] ?? row)

  return pixels.flatMap((row, i) => (i % 2 === 0 ? [rowOf(pet.colors, row, pixels[i + 1] ?? '', isApple)] : []))
}
