/** Rows drawn in place of the face's own, by their number. */
export type Pose = Readonly<Record<number, string>>

/** One pet: 16 pixels wide, 14 tall, a letter a pixel, a dot for nothing. docs/method.md says how to draw one. */
export type Pet = {
  /** What each letter is painted with. */
  colors: Readonly<Record<string, string>>
  face: readonly string[]
  /** The eyes look aside while Claude works. */
  left: Pose
  right: Pose
  /** The eyes of a blink and of sleep. */
  shut: Pose
  /** When the work is done, and when petted. */
  glad: Pose
  /** What it does while Claude works, a frame every 0.6 s, round and round. */
  work: readonly Pose[]
  /** Its work moves the eyes too, so no look and no blink is laid over it. */
  isFree?: true
}

export const WIDTH = 16
export const HEIGHT = 14
