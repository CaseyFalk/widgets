<script lang="ts">
  /**
   * One way of filling the prompt, as a stack of layers from the top down. Each layer has a shape, a colouring,
   * and the things nobody asked for that had to be decided to make it.
   */
  type Shape = 'slice' | 'heel' | 'heel-bottom' | 'loaf-top' | 'loaf-bottom' | 'spread' | 'melted' | 'lettuce' | 'tomato' | 'chilli' | 'cucumber' | 'coriander' | 'pickles' | 'cheese' | 'folds' | 'bacon' | 'palette' | 'components' | 'padlock' | 'id-card' | 'database' | 'bun-top' | 'bun-bottom' | 'patty' | 'olive-sauce'
  type Layer = { name: string; shape: Shape; tone: keyof typeof TONES; decisions: string[] }
  /**
   * stretch: how much longer and narrower than a square slice everything is, for a sandwich in a long loaf.
   * turned: a quarter turn, so that its length runs toward the viewer's left instead of their right. 'back': a
   * quarter turn the other way, which leaves anything written on a layer the right way up.
   * cut: sliced in half, straight across the middle or from corner to corner, with the halves a little apart.
   * toothpick: a cocktail stick through the top, with Atomic Object's atom mark where the frill would be.
   */
  type Sandwich = { name: string; stretch?: [number, number]; turned?: boolean | 'back'; cut?: keyof typeof CUTS; toothpick?: boolean; layers: Layer[] }
  /** shrink: for a prompt far too long to read. From its second line each line is smaller and narrower than the last, down to a point. */
  /** still: only a picture of the (first) sandwich, closed, filling whatever it is put in: nothing to read, point at or tab to. */
  let { prompt, sandwiches, shrink = false, still = false }: { prompt: string; sandwiches: Sandwich[]; shrink?: boolean; still?: boolean } = $props()

  /** Food colours, not brand ones: [top face, sides, and for some a second colour in the middle of the top]. */
  const TONES = {
    bread: ['#d2a05c', '#b9823f', '#f6e7c8'], // crust around a pale crumb
    crumb: ['#f3e2bd', '#dcc594'], // bread with its crusts cut off: the same pale tan all the way to the edge
    heel: ['#cd9a55', '#b9823f'], // the end of the loaf, crust side up: crust all over
    toast: ['#b97a35', '#9a6026', '#e3b672'],
    baguette: ['#dcab63', '#b9823f'],
    mayo: ['#fbf6e6', '#e2d9bd'],
    butter: ['#f9e08a', '#e3c35a'],
    jam: ['#b3264f', '#8a1c3c'],
    peanut: ['#c58a45', '#a26c2f'],
    lettuce: ['#9bd468', '#5fa23a'],
    herb: ['#58a84c', '#357a30'],
    cucumber: ['#bfe08e', '#3f7d32', '#e4f4c6'], // skin around pale flesh
    tomato: ['#e2433a', '#b82e28', '#f0776d'],
    chilli: ['#d8322b', '#a7231e', '#f08f7d'],
    pate: ['#a9796a', '#86594b'],
    bun: ['#dba24f', '#b67a31', '#f3dfb5'],
    beef: ['#6e4230', '#4f2d1f'],
    carrot: ['#f29a3d', '#cc6f1c'],
    bacon: ['#b5452f', '#8c3020'],
    pork: ['#a8623c', '#84492a'],
    turkey: ['#ecd0b2', '#cfa983'],
    cheddar: ['#f4a92f', '#d1861a'],
    swiss: ['#fbf0b8', '#e3d089'],
    // Not food: what the layers of an implementation are made of.
    wood: ['#dcab6b', '#b17c3f'],
    card: ['#ffffff', '#c3c8cf'],
    paper: ['#fcfcfa', '#cbcdc8'],
    brass: ['#f2b632', '#c48d17'],
  } satisfies Record<string, string[]>

  const UNIT = 62 // half the width of a slice of bread, in drawing units (px before scaling to fit)
  const BAND = 30 // how much of each layer's front shows below the layer above it, once the sandwich is pulled apart
  const MOUND = 8 // how many steps a spread's rounded edge is drawn in
  const SLIDE = 0.4 // how far the layer being pointed at slides out toward the viewer's right, in slice-widths
  const TILT = 0.42 // how far the top faces lean toward the viewer: 0.5 is true isometric, lower is flatter
  const TIP = 230 // the width of the list of layers beside the sandwich (or, in a narrow embed, of the tooltip), in px
  const ROW = 25 // the height of one layer's name in that list, in px

  let selected = $state(0)
  let active = $state<number | null>(null) // the item (see `items`) being hovered or focused
  let over = $state(false) // the cursor is over the widget, below the prompt and above the buttons
  let w = $state(0)
  let h = $state(0)
  let plate = $state<HTMLElement>()
  let tipHeight = $state(0)

  // A shrinking prompt starts like any other. From its second line, each whole line is smaller than the one above
  // it and narrower by as much, so the text tapers away to a point; the words after that are still there for a
  // screen reader. Where a line ends depends on the width, the font and the size of its own text, so the lines are
  // measured one at a time: shrink everything from the start of a line on, see how many words now fit in that
  // line's width, break it there, and go again.
  const FULL = 1 // how many lines are full size and full width
  const DWINDLE = 8 // how many more lines it takes to shrink to nothing
  let promptEl = $state<HTMLElement>()
  $effect(() => {
    w // the lines break differently at every width
    if (!shrink || !promptEl) return
    const [words, width] = [[...promptEl.children] as HTMLElement[], promptEl.clientWidth]
    const dwindle = () => {
      words.forEach((word) => ((word.style.fontSize = ''), word.classList.remove('br')))
      const full = parseFloat(getComputedStyle(words[0]).fontSize)
      let start = 0
      // The full lines end wherever the browser wrapped them: at the first word on a later line.
      for (let line = 0; line < FULL && start >= 0; line++) start = words.findIndex((word, k) => k > start && word.offsetTop > words[start].offsetTop)
      for (let step = 1; start > 0; step++) {
        const scale = Math.max(0, 1 - step / DWINDLE)
        words[start - 1].classList.add('br') // or the smaller word would now fit on the end of the line above
        words.slice(start).forEach((word) => (word.style.fontSize = `${full * scale}px`))
        if (!scale) break
        let [end, used] = [start, 0]
        do used += words[end++].getBoundingClientRect().width // always at least one word
        while (end < words.length && used + words[end].getBoundingClientRect().width <= width * scale)
        start = end < words.length ? end : -1
      }
    }
    dwindle()
    document.fonts.ready.then(dwindle) // the web font is a different width from its stand-in
  })

  // Every layer is first drawn from above, as outlines in slice-widths: u runs to the right-hand front edge, v to
  // the left-hand one. An outline goes anticlockwise.
  type Outline = [u: number, v: number][]
  /**
   * One solid piece of a layer. tone: its own colours, where the layer is a mix. rise: how far it sits above the
   * rest of the layer (drawing units). rigid: its middle; set for a piece that keeps its shape in a long, narrow
   * sandwich, where everything else is stretched. marks: flat details on its top, such as seeds or veins. core: the
   * outline of its second colour, worked out from `inner` before any cutting.
   */
  type Piece = {
    outline: Outline
    core?: Outline
    tone?: string[]
    rise?: number
    thick?: number // its own thickness, where that is not the layer's: something small sitting on top of it
    rigid?: [number, number]
    inner?: number
    marks?: { outline: Outline; fill: string }[]
    labels?: { text: string; at: [number, number]; size: number }[] // words written flat on its top, reading along u; size in slice-widths
  }

  /** A rounded square (higher `power` is squarer), optionally with a rippled edge. */
  const blob = (half: number, power: number, ripple = 0, ripples = 0, cu = 0, cv = 0): Outline => {
    const points = ripples ? 96 : 40
    return Array.from({ length: points }, (_, i) => {
      const a = (i / points) * 2 * Math.PI
      const r = half * (Math.abs(Math.cos(a)) ** power + Math.abs(Math.sin(a)) ** power) ** (-1 / power) * (1 + ripple * Math.sin(ripples * a))
      return [cu + r * Math.cos(a), cv + r * Math.sin(a)]
    })
  }
  /** A dollop of something spread: round and lopsided, and a different shape for each `seed`. */
  const dollop = (half: number, seed: number): Outline =>
    Array.from({ length: 72 }, (_, i) => {
      const a = (i / 72) * 2 * Math.PI
      const square = (Math.abs(Math.cos(a)) ** 2.6 + Math.abs(Math.sin(a)) ** 2.6) ** (-1 / 2.6)
      const r = half * square * (1 + 0.07 * Math.sin(3 * a + seed * 1.9) + 0.05 * Math.sin(5 * a + seed * 3.1) + 0.025 * Math.sin(8 * a + seed))
      return [r * Math.cos(a), r * Math.sin(a)]
    })
  const turn = (outline: Outline, angle: number, du = 0, dv = 0): Outline =>
    outline.map(([u, v]) => [du + u * Math.cos(angle) - v * Math.sin(angle), dv + u * Math.sin(angle) + v * Math.cos(angle)])
  const oval = (cu: number, cv: number, ru: number, rv: number, angle = 0, points = 18): Outline =>
    turn(Array.from({ length: points }, (_, i) => [ru * Math.cos((i / points) * 2 * Math.PI), rv * Math.sin((i / points) * 2 * Math.PI)]), angle, cu, cv)
  const dots = (cu: number, cv: number, count: number, ring: number, size: number, fill: string, squash = 1) =>
    Array.from({ length: count }, (_, i) => ({ outline: oval(cu + ring * Math.cos(i * 2.4 + 1), cv + ring * squash * Math.sin(i * 2.4 + 1), size, size, 0, 8), fill }))
  const line = (u1: number, v1: number, u2: number, v2: number, width: number): Outline => {
    const length = Math.hypot(u2 - u1, v2 - v1)
    const [nu, nv] = [(-(v2 - v1) / length) * (width / 2), ((u2 - u1) / length) * (width / 2)]
    return [[u1 - nu, v1 - nv], [u2 - nu, v2 - nv], [u2 + nu, v2 + nv], [u1 + nu, v1 + nv]]
  }
  /** A strip running the length of the sandwich at `v0`, optionally wavy. */
  const band = (v0: number, halfWidth: number, wave = 0, phase = 0): Outline => {
    const edge = Array.from({ length: 15 }, (_, i) => -1 + i / 7).map((u) => [u, v0 + wave * Math.sin(u * 7 + phase)])
    return [...edge.map(([u, v]): [number, number] => [u, v - halfWidth]), ...edge.reverse().map(([u, v]): [number, number] => [u, v + halfWidth])]
  }
  /** Which way each kind of cut faces: the two halves move apart along this direction. */
  const CUTS = { straight: [1, 0], diagonal: [Math.SQRT1_2, -Math.SQRT1_2] }
  const PARTED = 0.07 // how far each half moves from the cut, in slice-widths
  /** The part of an outline on the side of the middle that `[nu, nv]` points to, moved that way a little. */
  const half = (outline: Outline, [nu, nv]: number[]): Outline =>
    outline.flatMap(([u, v], k): Outline => {
      const [u2, v2] = outline[(k + 1) % outline.length]
      const [here, next] = [nu * u + nv * v, nu * u2 + nv * v2]
      const crossing: Outline = here >= 0 !== next >= 0 ? [[u + ((u2 - u) * here) / (here - next), v + ((v2 - v) * here) / (here - next)]] : []
      return here >= 0 ? [[u, v], ...crossing] : crossing
    }).map(([u, v]) => [u + nu * PARTED, v + nv * PARTED])
  /** The same "random" numbers every time, so nothing scattered moves between visits. */
  const scatter = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647

  /** A lettuce leaf: a frilled edge, a pale rib down the middle, and veins branching off it. */
  const leaf = (angle: number, du: number, dv: number, tone: string[], rise: number): Piece => ({
    outline: turn(blob(1.1, 2.4, 0.07, 15), angle, du, dv),
    tone,
    rise,
    marks: [line(-0.95, 0, 0.95, 0, 0.05), ...[-0.7, -0.35, 0, 0.35].flatMap((u) => [line(u, 0, u + 0.4, 0.8, 0.03), line(u, 0, u + 0.4, -0.8, 0.03)])].map(
      (vein) => ({ outline: turn(vein, angle, du, dv), fill: '#d5efae' }),
    ),
  })
  /** Coriander: a handful of separate sprigs, each a stalk with three small lobed leaves at its end. */
  const sprigs = (): Piece[] => {
    const next = scatter(7)
    return Array.from({ length: 8 }, () => {
      const [u, v, angle] = [-0.8 + 1.6 * next(), -0.6 + 1.2 * next(), next() * 6.28]
      const [tu, tv] = [u + 0.3 * Math.cos(angle), v + 0.3 * Math.sin(angle)]
      const leaflet = (a: number): Piece => {
        const [cu, cv] = [tu + 0.11 * Math.cos(angle + a), tv + 0.11 * Math.sin(angle + a)]
        return { outline: blob(0.105, 2, 0.22, 3, cu, cv), rigid: [cu, cv] }
      }
      return [{ outline: line(u, v, tu, tv, 0.035), tone: ['#3f8a3a', '#2f6d2c'] }, leaflet(-1.3), leaflet(1.3), leaflet(0)]
    }).flat()
  }
  /** Pickles: short matchsticks lying every which way, two of carrot to each one of daikon. */
  const pickles = (): Piece[] => {
    const next = scatter(11)
    return Array.from({ length: 20 }, (_, k) => {
      const [u, v, angle] = [-0.72 + 1.44 * next(), -0.68 + 1.36 * next(), -0.7 + 1.4 * next()]
      const [du, dv] = [0.2 * Math.cos(angle), 0.2 * Math.sin(angle) * 2.4] // the angle is undone by the stretch, so overdo it
      return { outline: line(u - du, v - dv, u + du, v + dv, 0.085), tone: k % 3 === 2 ? ['#f8f5ec', '#d6cfbb'] : undefined, rise: (k % 4) * 0.7 }
    })
  }
  /** Things strewn over a round top: each is one or more ovals, the same every time. */
  const strewn = (count: number, within: number, seed: number, ...ovals: [size: number, squash: number, fill: string][]) => {
    const next = scatter(seed)
    return Array.from({ length: count }, () => {
      const [far, around, angle] = [within * Math.sqrt(next()), next() * 6.28, next() * 3.14]
      return ovals.map(([size, squash, fill]) => ({ outline: oval(far * Math.cos(around), far * Math.sin(around), size, size * squash, angle, 10), fill }))
    }).flat()
  }
  /** The same outline, going anticlockwise whichever way it was drawn. */
  const anticlockwise = (outline: Outline): Outline =>
    outline.reduce((sum, [u, v], k) => sum + u * outline[(k + 1) % outline.length][1] - outline[(k + 1) % outline.length][0] * v, 0) < 0 ? [...outline].reverse() : outline
  /** A strip along a path, as wide at each point as `widths` says: one width for all of it, or one for each point. */
  const ribbon = (path: number[][], widths: number | number[]): Outline => {
    const sides = path.map((_, k) => {
      const [[pu, pv], [nu, nv]] = [path[Math.max(k - 1, 0)], path[Math.min(k + 1, path.length - 1)]]
      const half = (typeof widths === 'number' ? widths : widths[k]) / 2 / Math.hypot(nu - pu, nv - pv)
      return [-(nv - pv) * half, (nu - pu) * half]
    })
    return anticlockwise([...path.map(([u, v], k): [number, number] => [u - sides[k][0], v - sides[k][1]]), ...path.map(([u, v], k): [number, number] => [u + sides[k][0], v + sides[k][1]]).reverse()])
  }
  /** A rounded rectangle, `hu` by `hv` from its middle to its edges. */
  const slab = (hu: number, hv: number, cu = 0, cv = 0, power = 8): Outline => blob(1, power).map(([u, v]) => [cu + u * hu, cv + v * hv])
  /** A line of joined-up handwriting too hurried to read, from `u1` to `u2`, a different one for each `seed`. */
  const scribble = (u1: number, u2: number, v: number, seed: number): Outline =>
    ribbon(Array.from({ length: 56 }, (_, k) => [u1 + ((u2 - u1) * k) / 55, v + 0.045 * Math.sin((k / 55) * (u2 - u1) * 40 + seed + 1.5 * Math.sin((k / 55) * 9 + seed))]), 0.026)
  /** Things that sit on top of a layer, each as tall as it is raised. */
  const onTop = (height: number, tone: string[], outline: Outline, extra: Partial<Piece> = {}): Piece => ({ outline, tone, thick: height, rise: height, ...extra })
  /** A paintbrush lying from its tip to the end of its handle: bristles loaded with paint, a metal collar, a handle. */
  const brush = ([tu, tv]: number[], [eu, ev]: number[]): Piece[] => {
    const along = (t: number) => [tu + (eu - tu) * t, tv + (ev - tv) * t]
    return [
      onTop(4, ['#fd4d57', '#c9343d'], ribbon([along(0), along(0.07), along(0.15)], [0.02, 0.11, 0.1])),
      onTop(4, ['#c9ccd1', '#989da5'], ribbon([along(0.15), along(0.25)], 0.1)),
      onTop(4, ['#8a5a3a', '#6b4329'], ribbon([along(0.25), along(1)], [0.09, 0.05])),
    ]
  }
  /** The PostgreSQL elephant, near enough: two ears, a head with eyes, and a trunk hanging down in front. */
  const elephant = (cu: number, cv: number): Piece[] => {
    const blue = ['#336791', '#244c6c']
    const eyes = [-0.075, 0.075].flatMap((du) => [{ outline: oval(cu + du, cv - 0.07, 0.03, 0.03, 0, 10), fill: '#fff' }, { outline: oval(cu + du, cv - 0.065, 0.013, 0.013, 0, 8), fill: '#1f2f3d' }])
    return [
      onTop(3, blue, oval(cu - 0.2, cv - 0.05, 0.16, 0.2, 0, 28)),
      onTop(3, blue, oval(cu + 0.2, cv - 0.05, 0.16, 0.2, 0, 28)),
      onTop(3, blue, oval(cu, cv - 0.03, 0.18, 0.21, 0, 28), { rise: 3.1, marks: eyes }),
      onTop(3, blue, ribbon([[cu, cv + 0.02], [cu, cv + 0.24], [cu + 0.03, cv + 0.34], [cu + 0.11, cv + 0.39]], [0.16, 0.13, 0.1, 0.07]), { rise: 3.2 }),
    ]
  }
  /** A rectangle with square corners, between two of its opposite corners. */
  const box = (u1: number, v1: number, u2: number, v2: number): Outline => [[u1, v1], [u2, v1], [u2, v2], [u1, v2]]
  /**
   * One of a form's parts, as a small slab lying at an angle: a text field with something typed in it (dots, if it
   * is a secret), or a button in one of the brand's two colours. tier: how many others high it lies in the pile.
   */
  const part = (kind: 'text' | 'secret' | 'red' | 'dark', angle: number, du: number, dv: number, tier: number): Piece => {
    const field = kind === 'text' || kind === 'secret'
    const written = kind === 'secret' ? Array.from({ length: 6 }, (_, k) => oval(-0.42 + k * 0.1, 0, 0.03, 0.03, 0, 8)) : [field ? line(-0.44, 0, 0.1, 0, 0.045) : line(-0.18, 0, 0.18, 0, 0.05)]
    return {
      outline: turn(box(field ? -0.56 : -0.36, -0.15, field ? 0.56 : 0.36, 0.15), angle, du, dv),
      tone: { text: ['#fff', '#a3acb6'], secret: ['#fff', '#a3acb6'], red: ['#fd4d57', '#c9343d'], dark: ['#2d2d2d', '#151515'] }[kind],
      thick: 4,
      rise: 4 * tier - 8,
      marks: written.map((outline) => ({ outline: turn(outline, angle, du, dv), fill: field ? '#4c4845' : '#fff' })),
    }
  }
  /** A table drawn on a sheet: a tinted heading row, ruled lines, and a dash in every cell for what is written there. */
  const table = (us: number[], vs: number[]) => {
    const [u1, u2, v1, v2] = [us[0], us[us.length - 1], vs[0], vs[vs.length - 1]]
    return [
      { outline: [[u1, v1], [u2, v1], [u2, vs[1]], [u1, vs[1]]] as Outline, fill: '#d3deea' },
      ...vs.slice(0, -1).flatMap((v, row) => us.slice(0, -1).map((u, column) => ({ outline: line(u + 0.07, (v + vs[row + 1]) / 2, u + 0.07 + 0.16 + 0.07 * ((row * 3 + column * 2) % 4), (v + vs[row + 1]) / 2, 0.04), fill: row ? '#b3bcc7' : '#5d7c9b' }))),
      ...vs.map((v) => ({ outline: line(u1, v, u2, v, 0.016), fill: '#93a1b1' })),
      ...us.map((u) => ({ outline: line(u, v1, u, v2, 0.016), fill: '#93a1b1' })),
    ]
  }
  /**
   * What each shape is made of: how thick it is (drawing units), its pieces, and how far in the second colour
   * starts. A soft shape is a spread, not a solid: it is drawn without hard edges, and its outline is made per layer,
   * reaching `soft` slice-widths from the middle unless it is given one. dome: how much narrower a soft shape is at
   * the top than the bottom. under: the dome is upside down, a flat top over a rounded underside. marks: flat details
   * on top of a soft shape.
   */
  const SHAPES: Record<Shape, { thick: number; pieces: (Outline | Piece)[]; inner?: number; soft?: number; dome?: number; under?: boolean; marks?: { outline: Outline; fill: string }[] }> = {
    slice: { thick: 14, pieces: [blob(1, 7)], inner: 0.86 },
    // The ends of the loaf, drawn as the bun is: the top one crust side up, its top rolling over into its sides, and
    // the bottom one crust side down, its sides rolling under.
    heel: { thick: 14, pieces: [blob(1, 5)], soft: 1, dome: 0.16 },
    'heel-bottom': { thick: 14, pieces: [blob(1, 5)], soft: 1, dome: 0.12, under: true, inner: 0.86 },
    'loaf-top': { thick: 20, pieces: [blob(1.08, 4)] },
    'loaf-bottom': { thick: 11, pieces: [blob(1.08, 4)] },
    spread: { thick: 7, pieces: [], soft: 0.92 },
    melted: { thick: 7, pieces: [], soft: 1.07 }, // cheese that has run a little past the bread
    lettuce: { thick: 6, pieces: [leaf(0.35, -0.08, 0.07, ['#86c456', '#5a9a37'], 0), leaf(-1.15, 0.1, -0.06, ['#a6dc74', '#5fa23a'], 3)] }, // two leaves
    tomato: {
      thick: 5,
      pieces: [-1, 1].flatMap((a) => [-1, 1].map((b) => ({ outline: blob(0.43, 2, 0, 0, a * 0.47, b * 0.47), marks: dots(a * 0.47, b * 0.47, 6, 0.19, 0.026, '#f7e7a6') }))),
      inner: 0.62,
    },
    chilli: {
      thick: 3,
      pieces: [[-0.7, 0.3], [-0.35, -0.5], [-0.1, 0.55], [0.15, -0.1], [0.45, 0.6], [0.6, -0.55], [0.8, 0.1]].map(
        ([u, v]): Piece => ({ outline: oval(u, v, 0.115, 0.115), rigid: [u, v], inner: 0.62, marks: dots(u, v, 3, 0.035, 0.016, '#f8ebc4') }),
      ),
    },
    cucumber: {
      thick: 4,
      pieces: [-0.78, -0.47, -0.16, 0.16, 0.47, 0.78].map(
        (u, k): Piece => ({ outline: oval(u, k % 2 ? 0.3 : -0.3, 0.24, 0.15, 0.6), rigid: [u, k % 2 ? 0.3 : -0.3], inner: 0.8, marks: dots(u, k % 2 ? 0.3 : -0.3, 6, 0.07, 0.014, '#a9cf7c') }),
      ),
    },
    coriander: { thick: 2, pieces: sprigs() },
    pickles: { thick: 3, pieces: pickles() },
    cheese: { thick: 4, pieces: [blob(1.05, 14)] },
    folds: { thick: 6, pieces: [blob(0.96, 2.6, 0.07, 6)] },
    // A burger bun is round, its top a dome with sesame seeds; the sauce is mayonnaise with sliced olives through it.
    'bun-top': { thick: 26, pieces: [oval(0, 0, 1, 1, 0, 48)], soft: 1, dome: 0.4, marks: strewn(16, 0.45, 3, [0.04, 0.5, '#f7e9c0']) },
    'bun-bottom': { thick: 12, pieces: [oval(0, 0, 1, 1, 0, 48)], inner: 0.88 },
    patty: {
      thick: 12,
      pieces: [{ outline: blob(0.95, 2, 0.02, 9), marks: [-1, 0, 1].map((k) => ({ outline: line(k * 0.32 - (k ? 0.3 : 0.42), -k * 0.32 - (k ? 0.3 : 0.42), k * 0.32 + (k ? 0.3 : 0.42), -k * 0.32 + (k ? 0.3 : 0.42), 0.07), fill: '#4a2a1c' })) }], // three marks from the grill, side by side about the middle
    },
    'olive-sauce': { thick: 8, pieces: [], soft: 0.84, marks: strewn(11, 0.6, 9, [0.09, 0.8, '#8c9c3e'], [0.035, 0.8, '#c8402f']) },
    // Not sandwiches: the layers of an implementation, drawn the same way.
    // An artist's palette: a thumb hole, three dabs of paint along its far edge, and a brush across the near one.
    palette: {
      thick: 7,
      pieces: [
        { outline: oval(0, 0, 1.05, 0.82, 0, 56), marks: [{ outline: oval(0.66, 0.16, 0.13, 0.11), fill: '#8a5d2b' }] },
        onTop(4, ['#fd4d57', '#c9343d'], turn(dollop(0.16, 2), 0, -0.55, -0.28)),
        onTop(4, ['#16cbc4', '#0f9d98'], turn(dollop(0.16, 3), 0, -0.02, -0.5)),
        onTop(4, ['#f6bd3d', '#c9921c'], turn(dollop(0.16, 4), 0, 0.5, -0.38)),
        ...brush([-0.62, 0.28], [0.9, 0.74]),
      ],
    },
    // A form's parts before anyone has put them in order: text fields and buttons in a loose pile, three deep.
    components: {
      thick: 12,
      pieces: [
        part('text', 0.15, -0.35, -0.38, 0),
        part('secret', -0.2, 0.3, 0.5, 0),
        part('dark', 0.5, 0.68, -0.42, 0),
        part('secret', -0.5, 0.1, 0, 1),
        part('red', 0.25, -0.58, 0.5, 1),
        part('text', 0.3, -0.22, 0.3, 2),
        part('red', -0.3, 0.45, -0.45, 2),
      ],
    },
    // A padlock on its back: a brass body with a keyhole, and a steel shackle whose ends go into it.
    padlock: {
      thick: 12,
      pieces: [
        { outline: ribbon([[-0.4, -0.05], ...Array.from({ length: 17 }, (_, k) => [-0.4 * Math.cos((k / 16) * Math.PI), -0.3 - 0.4 * Math.sin((k / 16) * Math.PI)]), [0.4, -0.05]], 0.17), tone: ['#c9ccd1', '#989da5'], thick: 7, rise: -2.5 },
        {
          outline: slab(0.72, 0.5, 0, 0.3, 5),
          rise: 0.1, // drawn after the shackle, over its ends
          marks: [
            { outline: oval(0, 0.22, 0.1, 0.1), fill: '#4c4845' },
            { outline: [[-0.04, 0.26], [0.04, 0.26], [0.075, 0.5], [-0.075, 0.5]], fill: '#4c4845' },
          ],
        },
      ],
    },
    // An identity card: a photograph of nobody in particular, and two lines filled in by hand.
    'id-card': {
      thick: 6,
      pieces: [
        {
          outline: slab(1.1, 0.7),
          marks: [
            { outline: slab(0.25, 0.32, -0.72, -0.06, 6), fill: '#e2e6ea' },
            { outline: oval(-0.72, -0.16, 0.095, 0.095), fill: '#98a2ad' },
            { outline: oval(-0.72, 0.26, 0.18, 0.21, 0, 36).filter(([, v]) => v <= 0.24), fill: '#98a2ad' }, // shoulders
            { outline: scribble(0.18, 0.95, -0.17, 1), fill: '#4c4845' },
            { outline: scribble(0.47, 0.95, 0.21, 4), fill: '#4c4845' },
          ],
          labels: [
            { text: 'Email:', at: [-0.36, -0.11], size: 0.17 },
            { text: 'Password:', at: [-0.36, 0.27], size: 0.17 },
          ],
        },
      ],
    },
    // A sheet with a table of rows on it, and the database's elephant on its near corner, half on and half off.
    database: {
      thick: 5,
      pieces: [{ outline: slab(1.1, 0.85, 0, 0, 10), marks: table([-0.8, -0.3, 0.25, 0.8], [-0.65, -0.44, -0.23, -0.02, 0.19, 0.4]) }, ...elephant(0.6, 0.8)],
    },
    bacon: {
      thick: 4,
      pieces: [-0.68, 0, 0.68].map((v0, k) => ({
        outline: band(v0, 0.17, 0.06, k),
        marks: [band(v0 - 0.075, 0.028, 0.06, k), band(v0 + 0.07, 0.02, 0.06, k)].map((outline) => ({ outline, fill: '#eebfa9' })), // streaks of fat
      })),
    },
  }

  // Then it is turned to an isometric view and given depth: each piece becomes its top face plus the side walls
  // that face the viewer, the right-hand ones in shadow. Stacked from the top with no gaps, and scaled so that it
  // still fits when pulled apart; beside it, where there's room, a column for the tooltip.
  const beside = $derived(!still && w >= 560)
  const stack = $derived.by(() => {
    const { layers, stretch = [1, 1], turned, cut, toothpick } = sandwiches[selected]
    let top = layers.reduce((sum, layer) => sum + SHAPES[layer.shape].thick, 0) // the top of the layer, above the plate
    let [left, right] = [0, 0]
    const built = layers.map((layer, i) => {
      const shape = SHAPES[layer.shape]
      const { thick, soft } = shape
      const given = shape.pieces.map((piece): Piece => (Array.isArray(piece) ? { outline: piece } : piece))
      const whole = (soft && !given.length ? [{ outline: dollop(soft, i + 1) }] : given).map((piece): Piece => {
        const inner = piece.inner ?? shape.inner
        if (!inner) return piece
        const cu = piece.outline.reduce((sum, [u]) => sum + u, 0) / piece.outline.length
        const cv = piece.outline.reduce((sum, [, v]) => sum + v, 0) / piece.outline.length
        const within = (share: number): Outline => piece.outline.map(([u, v]) => [cu + (u - cu) * share, cv + (v - cv) * share])
        return { ...piece, core: within(inner) }
      })
      // A cut sandwich has every piece of every layer in two, which also shows the fillings on the cut faces.
      const pieces = !cut
        ? whole
        : whole.flatMap((piece) =>
            [1, -1]
              .map((side) => CUTS[cut].map((n) => n * side))
              .map((facing): Piece => ({ ...piece, outline: half(piece.outline, facing), core: piece.core && half(piece.core, facing), marks: piece.marks?.map((mark) => ({ ...mark, outline: half(mark.outline, facing) })).filter((mark) => mark.outline.length > 2) }))
              .filter((piece) => piece.outline.length > 2),
          )
      const y0 = -top
      top -= thick
      const at = ([u0, v0]: number[], { rigid, rise = 0 }: Piece = { outline: [] }) => {
        const [su, sv] = rigid ? [rigid[0] * stretch[0] + u0 - rigid[0], rigid[1] * stretch[1] + v0 - rigid[1]] : [u0 * stretch[0], v0 * stretch[1]]
        const [u, v] = turned === 'back' ? [sv, -su] : turned ? [-sv, su] : [su, sv]
        return [(u - v) * 0.866 * UNIT, (u + v) * TILT * UNIT + y0 - rise]
      }
      const ring = (points: number[][]) => 'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'z'
      // Everything to draw for this layer, in order: what comes later covers what came before.
      const paint: { d: string; fill: string; stroke?: string; width?: number; edge?: boolean; label?: { text: string; matrix: string; size: number } }[] = []
      const [face, side, crumb] = TONES[layer.tone] as string[]
      const order = (piece: Piece) => (piece.rise ?? 0) * 1000 + at(piece.outline[0], piece)[1] // lower pieces first, then far ones
      for (const piece of soft ? [] : [...pieces].sort((a, b) => order(a) - order(b))) {
        const [top, wall, middle] = piece.tone ?? TONES[layer.tone]
        const deep = piece.thick ?? thick
        const points = piece.outline.map((point) => at(point, piece))
        let walls = ''
        const shadow = Array<string>(9).fill('') // the walls again, sorted by how far round to the right they face
        points.forEach(([x, y], k) => {
          const [nx, ny] = points[(k + 1) % points.length]
          if (nx < x) { // this edge faces the viewer
            const d = `M${x.toFixed(1)} ${y.toFixed(1)}L${nx.toFixed(1)} ${ny.toFixed(1)}v${deep}L${x.toFixed(1)} ${(y + deep).toFixed(1)}z`
            walls += d
            // 0 for a wall facing fully left, 1 for one facing fully right: a flat side is one shade, a curve grades.
            const rightward = Math.min(Math.max(0.5 + (y - ny) / Math.hypot(nx - x, ny - y) / (2 * TILT), 0), 1)
            shadow[Math.round(rightward * 8)] += d
          }
          left = Math.min(left, x)
          right = Math.max(right, x)
        })
        paint.push({ d: walls, fill: wall, stroke: wall })
        shadow.forEach((d, level) => d && level && paint.push({ d, fill: `rgb(0 0 0 / ${(level / 8) * 0.16})` }))
        paint.push({ d: ring(points), fill: top, stroke: wall })
        if (piece.core && middle) paint.push({ d: ring(piece.core.map((point) => at(point, piece))), fill: middle })
        for (const mark of piece.marks ?? []) paint.push({ d: ring(mark.outline.map((point) => at(point, piece))), fill: mark.fill })
        // Words lie flat on the layer and turn with it: across is the way u runs, and down the way v does.
        for (const { text, at: [u, v], size } of piece.labels ?? []) {
          const [[x, y], [ax, ay], [dx, dy]] = [at([u, v]), at([u + 1, v]), at([u, v + 1])]
          paint.push({ d: '', fill: '#4c4845', label: { text, matrix: [ax - x, ay - y, dx - x, dy - y].map((n) => n / UNIT).concat(x, y).join(' '), size: size * UNIT } })
        }
      }
      // A spread has no walls or top edge. It is a mound: the outline drawn again and again from the bottom up,
      // each time a little smaller and a little closer to the top's colour, so the side rolls over into the top.
      // Around the whole of it goes a thin outline, as the solid layers have: darker than the mound's own edge
      // colour, which on a pale spread would not show.
      if (soft) {
        const dome = shape.dome ?? 0.1
        const steps = Array.from({ length: MOUND + 1 }, (_, step) => {
          const up = step / MOUND
          const narrow = 1 - dome * (shape.under ? 1 - up : up) ** 2
          const d = pieces.map((piece) => ring(piece.outline.map(([u, v]) => at([u * narrow, v * narrow])).map(([x, y]) => [x, y + thick * (1 - up)]))).join('')
          // Rounded under, the sides darken as they turn away from the light, and the top is a flat face.
          if (shape.under) return { d, fill: up < 1 ? `color-mix(in srgb, ${side}, #000 ${Math.round((1 - up) * 20)}%)` : face }
          return { d, fill: `color-mix(in srgb, ${face} ${Math.round(up * 100)}%, ${side})` }
        })
        pieces.flatMap((piece) => piece.outline).map((point) => at(point)).forEach(([x]) => ((left = Math.min(left, x)), (right = Math.max(right, x))))
        paint.push({ d: steps.map((step) => step.d).join(''), fill: side, stroke: `color-mix(in srgb, ${side}, #000 22%)`, edge: true }, ...steps)
        if (crumb) for (const piece of pieces) if (piece.core) paint.push({ d: ring(piece.core.map((point) => at(point))), fill: crumb })
        for (const mark of shape.marks ?? []) paint.push({ d: ring(mark.outline.map((point) => at(point))), fill: mark.fill })
      }
      // The cocktail stick stands in the middle of the top layer and moves with it. The mark on it faces the
      // viewer, not the sandwich: two teal orbits behind a dark ring, and a red orbit woven through
      // the ring around a red dot. Traced
      // from the logo in the ao-toolkit (ao-sales, data/assets/logo.png); proportions are in ring-widths.
      const pick = toothpick && i === 0
      if (pick) {
        const MARK = 1.35 // its size
        // An orbit, as a line. 'front': only its near half. 'outside': only the parts beyond the ring, so that
        // whatever is behind the mark shows through its middle instead.
        const orbit = (long: number, short: number, degrees: number, part?: 'front' | 'outside') => {
          let d = ''
          for (let k = 0; k <= (part === 'front' ? 32 : 64); k++) {
            const [x, y, t] = [MARK * long * Math.cos((k / 64) * 2 * Math.PI), MARK * short * Math.sin((k / 64) * 2 * Math.PI), (degrees * Math.PI) / 180]
            const hidden = part === 'outside' && Math.hypot(x, y) < MARK * 8.9
            if (!hidden) d += `${d && !d.endsWith(' ') ? 'L' : 'M'}${(x * Math.cos(t) - y * Math.sin(t)).toFixed(1)} ${(y0 - 30 - MARK * 8.9 + x * Math.sin(t) + y * Math.cos(t)).toFixed(1)}`
            else if (d && !d.endsWith(' ')) d += ' ' // a gap: the next point starts a new line
          }
          return d
        }
        paint.push(
          { d: `M0 ${y0 + 2}V${y0 - 30}`, fill: 'none', stroke: '#c9a877', width: 2.5 },
          { d: orbit(17.6, 3, 81.5, 'outside'), fill: 'none', stroke: '#16cbc4', width: 1.2 * MARK }, // the teal orbits stop at the ring
          { d: orbit(17.6, 3, 25, 'outside'), fill: 'none', stroke: '#16cbc4', width: 1.2 * MARK },
          { d: orbit(17.3, 3.3, -36), fill: 'none', stroke: '#fd4d57', width: 1.2 * MARK }, // the red one crosses its middle,
          { d: orbit(8.9, 8.9, 0), fill: 'none', stroke: '#4c4845', width: 4.1 * MARK }, // passes behind the ring on its far side
          { d: orbit(17.3, 3.3, -36, 'front'), fill: 'none', stroke: '#fd4d57', width: 1.2 * MARK }, // and in front on its near side
          { d: orbit(1.3, 1.3, 0) + 'z', fill: '#fd4d57' },
        )
      }
      // What is pointed at is the layer's own outline or, for a layer in pieces, a shape around them all, so the
      // gaps between tomato slices don't count as a miss.
      const reach = Math.max(...pieces.flatMap((piece) => piece.outline.flat()).map(Math.abs))
      const footprint = (pieces.length > 1 ? blob(reach, 4) : pieces[0].outline).map((point) => at(point))
      const hit = ring(footprint) + ring(footprint.map(([x, y]) => [x, y + thick]))
      const ys = footprint.map(([, y]) => y)
      const [tipX, tipY] = footprint.reduce((far, point) => (point[0] > far[0] ? point : far)) // its right-hand corner
      return { ...layer, paint, hit, lift: 0, middleY: y0 + thick / 2, tipX, tipY: tipY + thick / 2, back: Math.min(...ys, pick ? y0 - 68 : Infinity), front: Math.max(...ys) + thick }
    })
    // Pulled apart, the layers are not evenly spaced. Each is placed so that its front edge sits the same distance
    // below the front edge of the layer above: a wide leaf and a small dab of mayonnaise then show the same
    // depth of themselves, and are as easy to point at as each other.
    const middle = built.reduce((sum, layer, i) => sum + layer.front - i * BAND, 0) / built.length
    built.forEach((layer, i) => (layer.lift = still ? 0 : layer.front - i * BAND - middle)) // a still one is never pulled apart, so is drawn as big as fits closed
    const high = Math.min(...built.map((layer) => layer.back - layer.lift))
    let low = Math.max(...built.map((layer) => layer.front - layer.lift))
    const room = beside ? w - TIP - 16 : w
    if (!still) {
      right += SLIDE * 0.866 * UNIT // room for a layer to slide out
      low += SLIDE * TILT * UNIT
    }
    const scale = Math.min(1.25, (h - 8) / (low - high), (room - 8) / (right - left))
    const y = h / 2 - ((high + low) / 2) * scale
    return { layers: built, scale, x: room / 2 - ((left + right) / 2) * scale, y, top: y + high * scale, room } // top: of the whole sandwich, pulled apart
  })
  // The sandwich is pulled apart for as long as the cursor is over the widget between the prompt and the buttons
  // (at any distance across), or a layer has keyboard focus. It never changes shape after that: the layer being pointed
  // at just slides out sideways.
  // What the list beside the sandwich shows. Layers that share a name are one item: every slice of bread is
  // "Bread". They are pointed at, highlighted and described together, and each gets its own line to the label.
  const items = $derived.by(() => {
    const list: { name: string; decisions: string[]; layers: number[] }[] = []
    sandwiches[selected].layers.forEach((layer, i) => {
      let item = list.find((other) => other.name === layer.name)
      if (!item) list.push((item = { name: layer.name, decisions: [], layers: [] }))
      item.decisions.push(...layer.decisions)
      item.layers.push(i)
    })
    return list
  })
  const itemOf = $derived(sandwiches[selected].layers.map((layer) => items.findIndex((item) => item.name === layer.name)))
  // In a narrow embed, as on a phone, it is always pulled apart: there is no hover there to open it, and a tap
  // should land on the layer it was aimed at, not on wherever that layer is once the sandwich has opened. Each
  // sandwich is first drawn closed, though, and opens half a second later, so that it is seen to come apart: when the
  // widget first appears, and again every time another sandwich is chosen.
  const CLOSED = 500 // how long it stays closed first, in ms
  let apart = $state(false)
  const drawn = $derived(w > 0)
  $effect(() => {
    selected
    if (!drawn) return
    apart = false
    const wait = setTimeout(() => (apart = true), CLOSED)
    return () => clearTimeout(wait)
  })
  const open = $derived((!still && !beside && apart) || over || active !== null)
  const track = (e: PointerEvent) => {
    const { top, bottom } = plate!.getBoundingClientRect()
    over = e.clientY >= top && e.clientY <= bottom
  }
  const slide = (i: number) => (active === itemOf[i] ? `${SLIDE * 0.866 * UNIT}px, ${SLIDE * TILT * UNIT}px` : '0, 0')

  // Beside the sandwich is a list of its layers. The one being pointed at (on the sandwich or in the list) grows
  // into a card with its decisions, starting on its own row unless that would run off the bottom. A line joins
  // the card's title to the right-hand corner of the layer, where it has slid to.
  let cardHeight = $state(0)
  const listTop = $derived(Math.max(0, (h - items.length * ROW) / 2)) // the list sits half-way down
  const cardTop = $derived(active === null ? 0 : Math.max(0, Math.min(listTop + active * ROW, h - cardHeight)) - listTop) // within the list
  const link = $derived.by(() => {
    if (active === null || !beside) return null
    const end = `L${w - TIP - 6} ${listTop + cardTop + ROW / 2}`
    return items[active].layers
      .map((i) => stack.layers[i])
      .map((layer) => `M${stack.x + (layer.tipX + SLIDE * 0.866 * UNIT) * stack.scale} ${stack.y + (layer.tipY - layer.lift + SLIDE * TILT * UNIT) * stack.scale}${end}`)
      .join('')
  })
  // In a narrow embed there is no room for the list, and a card does its job: sitting just above the sandwich, where
  // it covers the prompt and not the layers, unless it is too tall to fit between there and the top of the widget.
  // A tap has no hover to end, so it has a button to close it.
  const tip = $derived(active === null || beside ? null : { item: items[active], top: Math.max(8 - (plate?.offsetTop ?? 0), stack.top - 8 - tipHeight) })
</script>

<!-- A finger has no hover to end, so after a tap the sandwich stays open. -->
<main class:still inert={still} onpointermove={track} onpointerdown={track} onpointerleave={(e) => e.pointerType === 'mouse' && (over = false)}>
  {#if still}
    <!-- No prompt. -->
  {:else if shrink}
    <!-- In pieces that each end where a line may: at a space or a hyphen. A piece has nowhere inside it to wrap,
         so every piece is on exactly one line and can be measured and sized with it. -->
    <p class="prompt shrink" bind:this={promptEl}>{#each `“${prompt}”`.split(/(?<=[ -])/) as word}<span>{word}</span>{/each}</p>
  {:else}
    <p class="prompt">“{prompt}”</p>
  {/if}
  <div class="plate" bind:this={plate} bind:clientWidth={w} bind:clientHeight={h}>
    {#if w}
      {#key selected}
        <svg
          viewBox="0 0 {w} {h}"
          role="group"
          aria-label="{sandwiches[selected].name}, layer by layer"
          onpointerleave={(e) => e.pointerType === 'mouse' && (active = null)}
        >
          <g transform="translate({stack.x} {stack.y}) scale({stack.scale})" class:pointing={active !== null} class:open>
            <!-- Drawn from the bottom up, so each layer overlaps the one beneath it. -->
            {#each stack.layers.map((layer, i) => ({ layer, i })).reverse() as { layer, i } (i)}
              <g class="layer" class:on={active === itemOf[i]} style="transform: translateY({open ? -layer.lift : 0}px) translate({slide(i)})">
                {#each layer.paint as part}
                  {#if part.label}
                    <text transform="matrix({part.label.matrix})" font-size={part.label.size} font-weight="600" fill={part.fill} stroke="none" aria-hidden="true">{part.label.text}</text>
                  {:else}
                    <path class:edge={part.edge} d={part.d} fill={part.fill} stroke={part.stroke ?? 'none'} stroke-width={part.width} />
                  {/if}
                {/each}
              </g>
            {/each}
            <!-- For the keyboard: each item can be tabbed to, in order from the top, at the first of its layers. -->
            {#each items as item, k}
              <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
              <path
                class="focus"
                d={stack.layers[item.layers[0]].hit}
                role="img"
                aria-label={item.name}
                aria-describedby={active === k ? 'tip' : undefined}
                tabindex="0"
                onfocus={() => (active = k)}
                onblur={() => (active = null)}
              />
            {/each}
            <!-- For the cursor: each layer where it sits once pulled apart, upper layers in front. These stay put
                 when a layer slides out; otherwise it would slide out from under the cursor. -->
            {#each stack.layers.map((layer, i) => ({ layer, i })).reverse() as { layer, i } (i)}
              <path
                class="hit"
                role="presentation"
                d={layer.hit}
                transform="translate(0 {-layer.lift})"
                onpointerenter={() => (active = itemOf[i])}
                onpointerleave={(e) => e.pointerType === 'mouse' && active === itemOf[i] && (active = null)}
              />
            {/each}
          </g>
          {#if link}
            <path class="link" d={link} />
          {/if}
        </svg>
      {/key}
      {#if beside}
        <!-- The keyboard reaches each layer on the sandwich itself; these are for reading and for the cursor. The
             names never move. The one being pointed at grows into a card that floats over the names below it,
             and the cursor passes through that card to the rows underneath, so that nothing shifts under the
             cursor on its way from one name to the next. -->
        <div class="side" style="width: {TIP}px; top: {listTop}px">
          <ol class="layers" onpointerleave={() => (active = null)}>
            {#each items as item, k}
              <li class:on={active === k} onpointerenter={() => (active = k)}>{item.name}</li>
            {/each}
          </ol>
          {#if active !== null}
            <div class="card" id="tip" bind:offsetHeight={cardHeight} style="top: {cardTop}px">
              <strong>{items[active].name}</strong>
              <!-- A layer with nothing decided about it is only named. -->
              {#if items[active].decisions.length}
                <ul>
                  {#each items[active].decisions as decision}
                    <li>{decision}</li>
                  {/each}
                </ul>
              {/if}
            </div>
          {/if}
        </div>
      {/if}
      {#if tip}
        <div class="tip" id="tip" role="tooltip" bind:offsetHeight={tipHeight} style="top: {tip.top}px">
          <strong>{tip.item.name}</strong>
          {#if tip.item.decisions.length}
            <ul>
              {#each tip.item.decisions as decision}
                <li>{decision}</li>
              {/each}
            </ul>
          {/if}
          <button aria-label="Close" onclick={() => (active = null)}>
            <svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true"><path d="M8 8l16 16M24 8L8 24" /></svg>
          </button>
        </div>
      {/if}
    {/if}
  </div>

  <!-- With only one sandwich there is nothing to choose. -->
  {#if sandwiches.length > 1}
    <div class="choices" role="group" aria-label="Sandwich shown">
      {#each sandwiches as sandwich, i}
        <button aria-pressed={selected === i} onclick={() => ((active = null), (selected = i))}>{sandwich.name}</button>
      {/each}
    </div>
  {/if}
</main>

<style>
  /* AO design system tokens, as in the other widgets. DIN OT is licensed, so Barlow stands in. */
  main {
    --background: #f9f9f9;
    --card: #fff;
    --foreground: #4c4845;
    --heading: #2d2d2d;
    --mid-grey: #757575;
    --grey: #c3c3c3;
    --border: #e5e5e5;
    --primary: #fd4d57;

    position: relative; /* what the plate's distance from the top is measured from (see `tip`) */
    display: grid;
    grid-template-rows: auto 1fr auto; /* the prompt, the sandwich, the buttons */
    gap: 8px;
    height: 100dvh;
    min-height: 380px;
    padding: 24px;
    font-family: 'DIN OT', 'din-ot', 'Barlow', system-ui, sans-serif;
  }

  main.still {
    grid-template-rows: 1fr;
    height: 100%;
    min-height: 0;
    padding: 0;
  }

  /* The prompt, as something said: quoted, centred and quiet. */
  .prompt {
    margin: 0;
    font: 18px/1.5 'JetBrains Mono', ui-monospace, monospace;
    text-align: center;
    color: var(--mid-grey);
    overflow-wrap: anywhere;
  }
  /* The words carry the size, not the paragraph: a line is then only as tall as the words on it, and the lines
     close up as the words shrink. */
  .prompt.shrink {
    font-size: 0;
  }
  .prompt.shrink span {
    font-size: 18px; /* as .prompt */
  }
  /* The last word of a line that has been measured: the line ends here whatever size the next word is. */
  .prompt.shrink :global(.br)::after {
    content: '\A';
    white-space: pre;
  }

  .plate {
    position: relative;
    min-height: 0;
  }
  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    animation: appear 200ms cubic-bezier(0, 0, 0.2, 1);
  }
  @keyframes appear {
    from {
      opacity: 0;
    }
  }
  .layer {
    stroke-width: 1px;
    stroke-linejoin: round;
    pointer-events: none;
    transition:
      transform 200ms cubic-bezier(0.4, 0, 0.2, 1),
      opacity 200ms;
  }
  /* While the sandwich is pulled apart each layer keeps its own surface. Without this the browser makes and discards
     one every time a layer starts or stops moving or fading, and the joins between them can flash as thin lines.
     Not for good: a page of closed sandwiches each holding a surface per layer is slow to scroll. */
  .open .layer {
    will-change: transform, opacity;
  }
  .edge {
    stroke-width: 2px; /* half of it shows, outside the mound */
  }
  /* The layers not being pointed at turn part see-through. */
  .pointing .layer:not(.on) {
    opacity: 0.45;
  }
  .focus {
    fill: none;
    pointer-events: none;
    outline: none; /* the layer sliding out is also the focus indicator */
  }
  .hit {
    fill: transparent;
  }

  /* The design system's card surface, as on the outcomes widget's tooltip. */
  .tip {
    position: absolute;
    left: 50%;
    z-index: 1;
    translate: -50%;
    box-sizing: border-box;
    width: min(320px, 100%);
    padding: 12px 44px 12px 14px; /* room on the right for the close button */
    border: 1px solid var(--border);
    background: var(--card);
    box-shadow: 0 4px 16px rgb(0 0 0 / 0.08);
    font-size: 13px;
    line-height: 17px;
    color: var(--foreground);
    pointer-events: none;
    animation: appear 200ms cubic-bezier(0, 0, 0.2, 1);
  }
  .tip strong {
    display: block;
    font-size: 16px;
    font-weight: 700;
    line-height: 18px;
    color: var(--heading);
  }
  .tip ul {
    margin: 8px 0 0;
    padding-left: 16px;
  }
  .tip li + li {
    margin-top: 5px;
  }
  .tip li::marker {
    color: var(--primary);
  }
  /* An icon-only button, as on the outcomes widget's card: no border, the icon turning red on hover. The card lets
     the pointer through to the sandwich; its button doesn't. */
  .tip button {
    position: absolute;
    top: 8px;
    right: 8px;
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    background: none;
    color: var(--heading);
    cursor: pointer;
    pointer-events: auto;
    transition: color 200ms;
  }
  .tip button:hover {
    color: var(--primary);
  }
  .tip button:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: -2px;
  }
  .tip button svg {
    position: static; /* not the sandwich's drawing, which the rule for that would make it */
    width: 18px;
    height: 18px;
    animation: none;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
  }
  /* The line from a layer to its name. */
  .link {
    fill: none;
    stroke: var(--primary);
    stroke-width: 1.5px;
    pointer-events: none;
  }
  .side {
    position: absolute;
    right: 0;
    font-size: 15px;
  }
  .layers {
    margin: 0;
    padding: 0;
    list-style: none;
    color: var(--mid-grey);
  }
  .layers li {
    padding-left: 10px;
    border-left: 2px solid var(--border);
    font-weight: 600;
    line-height: 25px; /* ROW */
    cursor: default;
    transition:
      color 200ms,
      border-color 200ms;
  }
  .layers li.on {
    border-color: var(--primary);
    color: var(--heading);
  }
  /* The design system's card surface. Its title sits exactly over the name it grew from. */
  .card {
    position: absolute;
    left: 0;
    right: 0;
    box-sizing: border-box;
    padding: 0 12px 10px 10px;
    border: 1px solid var(--border);
    border-left: 2px solid var(--primary);
    background: var(--card);
    box-shadow: 0 4px 16px rgb(0 0 0 / 0.08);
    line-height: 19px;
    color: var(--foreground);
    pointer-events: none;
    animation: appear 200ms cubic-bezier(0, 0, 0.2, 1);
  }
  .card strong {
    display: block;
    font-weight: 700;
    line-height: 25px; /* ROW */
    color: var(--heading);
  }
  /* With no details to show, the card is exactly the size of the name it covers: one row, borders included. */
  .card:not(:has(ul)) {
    padding-bottom: 0;
  }
  .card:not(:has(ul)) strong {
    line-height: 23px; /* ROW, less the card's top and bottom borders */
  }
  .card ul {
    margin: 2px 0 0;
    padding-left: 16px;
    font-size: 13px;
    line-height: 17px;
  }
  .card li + li {
    margin-top: 4px;
  }
  .card li::marker {
    color: var(--primary);
  }

  /* AO buttons: sharp corners, uppercase labels, a fill that swipes across on hover. */
  .choices {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .choices button {
    position: relative;
    isolation: isolate;
    flex: 1 0 auto; /* share the row, but wrap to a second one before a label is cut off */
    padding: 9px 6px;
    overflow: hidden;
    border: 1px solid var(--heading);
    border-radius: 0;
    background: none;
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    white-space: nowrap;
    color: var(--heading);
    cursor: pointer;
    transition: color 200ms;
  }
  .choices button::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: var(--heading);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 200ms;
  }
  .choices button:hover,
  .choices button[aria-pressed='true'] {
    color: var(--background);
  }
  .choices button:hover::before,
  .choices button[aria-pressed='true']::before {
    transform: scaleX(1);
  }
  .choices button:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
  }
</style>
