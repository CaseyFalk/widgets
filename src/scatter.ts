// A disintegration effect that's worked out entirely from how far along it is, so it can run in either direction and
// stop anywhere. Its values follow the "scatter" preset from vanilla-disintegrate (MIT, by Yury Uvarov):
// https://github.com/uvarov-frontend/vanilla-disintegrate
const RELEASE_RANDOMNESS = 0.22
const STAGGER = 0.55 // How much of the effect passes before the last fragment starts to move.
const HORIZONTAL_TRAVEL = [-125, 125]
const HORIZONTAL_DRIFT = 42
const VERTICAL_TRAVEL = [-105, 36]
const SWIRL = 8
const FADE_START = 0.12
const END_SCALE = 0.4
const FADE_CURVE = 3 // Differs from the preset's straight fade, which looked finished well before the zoom did.

export type Fragment = {
  x: number
  y: number
  size: number
  color: string
  alpha: number
  release: number // When it starts moving, from 0 to 1.
  dx: number
  dy: number
  phase: number
}

const between = ([from, to]: number[], amount: number) => from + (to - from) * amount
const ramp = (value: number, from: number, to: number) => Math.min(1, Math.max(0, (value - from) / (to - from)))

/** `across` is how far along the text the fragment is, from 0 at the left edge to 1 at the right. */
export function createFragment(
  { x, y, size, color, alpha }: Pick<Fragment, 'x' | 'y' | 'size' | 'color' | 'alpha'>,
  across: number,
  random: () => number = Math.random,
): Fragment {
  return {
    x,
    y,
    size,
    color,
    alpha,
    release: across * (1 - RELEASE_RANDOMNESS) + random() * RELEASE_RANDOMNESS,
    dx: between(HORIZONTAL_TRAVEL, random()) + HORIZONTAL_DRIFT * random(),
    dy: between(VERTICAL_TRAVEL, random()),
    phase: random() * Math.PI * 2,
  }
}

// The camera eases in and out, roughly along a smoothstep curve, but the preset is meant to run at a steady pace. This
// inverse smoothstep undoes the easing, turning the camera's position into roughly how much of the zoom's time has passed.
const steadyPace = (amount: number) => 0.5 - Math.sin(Math.asin(1 - 2 * amount) / 3)

/** Where a fragment is at `amount`, from 0 (whole, in its original place) to 1 (gone). */
export function fragmentAt(fragment: Fragment, amount: number) {
  const start = fragment.release * STAGGER
  const local = ramp(steadyPace(amount), start, start + 1 - STAGGER)
  const burst = 1 - (1 - local) ** 3
  const swirl = Math.sin(local * Math.PI * 2 + fragment.phase) - Math.sin(fragment.phase)
  return {
    x: fragment.x + fragment.dx * burst + SWIRL * swirl,
    y: fragment.y + fragment.dy * burst,
    size: fragment.size * (1 - (1 - END_SCALE) * local),
    alpha: fragment.alpha * (1 - ramp(local, FADE_START, 1) ** FADE_CURVE),
  }
}
