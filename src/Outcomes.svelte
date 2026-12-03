<script lang="ts">
  import { cubicInOut } from 'svelte/easing'
  import type { Snippet } from 'svelte'
  import { Tween } from 'svelte/motion'

  /** One plan per arrow: what an agent given only the prompt said it would build. */
  type Plan = { title: string; image?: string; decisions: string[] } // decisions: what the agent chose unasked
  $effect(() => plans.forEach((p) => p.image && (new Image().src = p.image))) // fetched up front, so the first card doesn't wait

  /**
   * Where each outcome sits, as fractions of the area right of the prompt (arbitrary, but inside the blob),
   * then how its arrow wanders on the way there: the number of waves, and their size relative to the arrow's
   * length (negative starts the other way). One with no arrow given is a place in the space that this prompt
   * never leads to: it is drawn in green, on its own. A fifth number names another outcome (by position in this
   * list) that the arrow swerves to the far side of on its way past.
   */
  const SPREAD = [
    [0.6, 0.36, 1.5, 0.07],
    [0.83, 0.15, 2.5, -0.045],
    [0.93, 0.36, 2, 0.03, 5],
    [0.86, 0.7, 3, 0.035],
    [0.62, 0.77, 1.75, -0.075],
    [0.72, 0.5],
  ]
  // `hint` is the outcome (by position) that shows the reader the Xs can be opened: see the play, below.
  // `steps` (ring telling only) are what keeps the one arrow on course: it wanders off, and each step in turn is a
  // wall that turns it back, the space closing in a little more each time. See the walls, below.
  // `ring` is the other telling: the blob of possibilities closes in to a small circle drawn closely around the
  // one outcome, as its arrow arrives.
  // `picture` draws a plan's picture (given its position) where the plans have no image files of their own.
  let {
    prompt,
    plans,
    outcomes = SPREAD,
    ring = false,
    hint,
    steps,
    heading = 'Domain of possible implementations',
    picture,
  }: { prompt: string; plans: Plan[]; outcomes?: number[][]; ring?: boolean; hint?: number; steps?: string[]; heading?: string; picture?: Snippet<[number]> } = $props()
  const STEPS = 200 // points along each arrow; enough for a sharp swerve to look smooth
  const X = 6.5 // half the width of an X, in px
  const GAP = 12 // how far short of its X an arrow stops
  const SWERVE = 55 // how far before and after an outcome an arrow spends getting round it, in px
  const RING = 13 // the circle's radius in the ring telling, where an arrow stops at the circle's edge instead

  // Drawn in real pixels, so the Xs and arrowheads keep their shape at any embed width.
  let w = $state(0)
  let h = $state(0)

  let active = $state<number | null>(null) // the outcome being hovered: it is drawn heavier
  let open = $state<number | null>(null) // the outcome whose card is showing, after a click on it
  let opener: SVGGElement | undefined // what was clicked, so the keyboard returns there when the card closes
  let closer = $state<HTMLButtonElement>()
  const close = () => {
    if (open === null) return
    open = null
    opener?.focus()
  }
  let byHand = false // the card was opened by the reader, not by the hint
  $effect(() => void (byHand && closer?.focus())) // into the card when the reader opens it, so Enter or Escape closes it

  // With several outcomes the drawing plays once, the first time the whole widget is on screen: there are no
  // outcomes to begin with, then each arrow flows out from the prompt and its X appears where it lands, and once
  // they have all landed the wanted outcome, which none of them reached, appears too.
  const FLOW = 3800 // how long the slowest arrow takes, in ms
  const PACE = [0.786, 1, 0.668, 0.86, 0.727] // each arrow's share of that, so no two move at quite the same speed
  const STAGGER = 200 // how long after the one before each arrow sets off
  const FADE = 500 // how long an X takes to fade in once its arrow has arrived
  const BOUNCED = 5200 // how long the arrow that is turned back by walls takes: it has further to go
  const takes = (n: number) => (steps ? BOUNCED : FLOW * PACE[n % PACE.length]) // how long arrow n is in flight, in ms
  const lands = (n: number) => n * STAGGER + takes(n) // when it arrives
  const allLand = $derived(Math.max(...outcomes.map((o, n) => (o.length > 2 ? lands(n) : 0)))) // when the last one does
  let main: HTMLElement
  // A reader who has asked for less motion gets the finished drawing from the start: nothing plays, so there is
  // nothing to wait for and nothing to replay.
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches
  let going = $state(REDUCED) // the arrows have set off
  let landed = $state(false) // they have all arrived, and can be pointed at and clicked
  const WHOLE = 0.99 // all of it showing, give or take the fraction of a pixel that browsers can leave an exact 1 short by
  $effect(() => {
    const seen = new IntersectionObserver(([entry]) => entry.intersectionRatio >= WHOLE && ((going = true), seen.disconnect()), { threshold: WHOLE })
    seen.observe(main)
    return () => seen.disconnect()
  })
  $effect(() => {
    if (!going || landed) return
    void plays // start the wait again on a replay
    const wait = setTimeout(() => (landed = true), REDUCED ? 0 : allLand + FADE * (outcomes.some((o) => o.length < 3) ? 2 : 1)) // a wanted outcome fades in after the rest
    return () => clearTimeout(wait)
  })
  // The hint, on the first play only: once the hinted outcome's X has faded in it throbs, growing and settling
  // back, and then its card opens by itself, to show that the Xs open. Not on a replay, by which time the reader
  // knows; and not for a reader who has asked for less motion.
  const THROB = 700 // how long the throb takes, in ms
  $effect(() => {
    if (!going || ring || hint === undefined || REDUCED) return
    const wait = setTimeout(() => ((byHand = false), (opener = undefined), (open = hint)), lands(hint) + FADE + THROB)
    return () => clearTimeout(wait)
  })
  // In the ring telling the space starts as the same blob and closes in on the outcome as the arrow nears it:
  // by the time the arrow arrives it is the small circle. Both shapes are the same number of points round, each
  // of the blob's points paired with the point of the circle in the same direction from the blob's middle, so
  // one can be slid to the other.
  const BLOB = 'M30 8C44 0 60-1 72 4S98 18 97 34 94 50 95 60 101 73 96 82 80 97 65 97 44 99 33 90 4 76 5 62 15 48 13 39 3 29 8 21 18 13 30 8Z'
  const outline = (() => {
    const n = BLOB.match(/-?\d+/g)!.map(Number) // the start; a curve of two handles and an end; then curves giving only their second handle
    const points: number[][] = []
    let [x0, y0, hx, hy] = [n[0], n[1], n[2], n[3]]
    for (let i = 4; i < n.length; i += 4) {
      const [cx, cy, x, y] = n.slice(i, i + 4)
      for (let k = 0; k < 10; k++) {
        const t = k / 10
        const u = 1 - t
        points.push([u ** 3 * x0 + 3 * u * u * t * hx + 3 * u * t * t * cx + t ** 3 * x, u ** 3 * y0 + 3 * u * u * t * hy + 3 * u * t * t * cy + t ** 3 * y])
      }
      ;[x0, y0, hx, hy] = [x, y, 2 * x - cx, 2 * y - cy] // the next curve's first handle mirrors this one's second
    }
    return points // in the blob's own 100 by 100 box
  })()
  const closing = new Tween(0, { easing: cubicInOut }) // 0: the blob; 1: the circle
  $effect(() => {
    if (!ring || !going) return
    void plays // and again on a replay, from the blob
    if (REDUCED) return void closing.set(1, { duration: 0 })
    closing.set(0, { duration: 0 })
    // With no walls it closes steadily over the last of the flight. With walls it closes only in bursts, one
    // each time the arrow is turned back, and is the circle after the last of them.
    if (!steps) return void closing.set(1, { delay: lands(0) * 0.3, duration: lands(0) * 0.7 })
    const bursts = walls.map((wall, k) => setTimeout(() => closing.set((k + 1) / walls.length, { duration: 500 }), wall.at * BOUNCED))
    return () => bursts.forEach(clearTimeout)
  })
  const space = $derived.by(() => {
    if (!ring || !w) return ''
    const { x, y } = arrows[0]
    // Where the blob sits in the other telling: the right-hand 56% of the drawing, 2% in from top and bottom.
    const blob = outline.map(([px, py]) => [w * (0.44 + 0.0056 * px), h * (0.02 + 0.0096 * py)])
    const mx = blob.reduce((sum, p) => sum + p[0], 0) / blob.length
    const my = blob.reduce((sum, p) => sum + p[1], 0) / blob.length
    return (
      blob
        .map(([bx, by], i) => {
          const far = Math.hypot(bx - mx, by - my)
          const px = bx + (x + (RING * (bx - mx)) / far - bx) * closing.current
          const py = by + (y + (RING * (by - my)) / far - by) * closing.current
          return `${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`
        })
        .join('') + 'Z'
    )
  })
  // The drawing is thrown away and made afresh for each play (see the #key below): new elements always start
  // their animations from the beginning, where taking a class off and putting it back may go unnoticed.
  let plays = $state(0)
  const replay = () => {
    landed = false
    plays++
  }
  let nameWidth = $state(0)
  let mainWidth = $state(0)
  const inner = $derived(mainWidth - 48) // 48 = main's padding
  // A short prompt leaves its column empty to its right. The arrows start that far left of the drawing, at the
  // prompt's edge, not the column's.
  let promptWidth = $state(0)
  // On a phone the prompt may break at any space, not only where the caller chose, so that its column is one word
  // wide and the drawing has the rest (see the narrow layout in the styles).
  const narrow = $derived(mainWidth > 0 && mainWidth <= 480)
  const lead = $derived(w && promptWidth ? Math.max(0, inner - w - promptWidth) : 0)
  const roomy = $derived(inner >= 580) // room for the 292px picture and a readable column of text beside it
  const TIP = $derived(Math.min(inner, roomy ? 604 : 292)) // the card's width, in px: never wider than the widget

  // The walls: the arrow sets off the wrong way, up, and a wall appears in front of it and sends it back down,
  // where the next one sends it up again, and so on, each wall nearer the line than the last, and the last one
  // sending it straight home. Between walls it runs straight but for a wiggle. `turns` are the corners of that path, as how far along the line to the outcome and how far
  // off to the side (in px, down the screen being positive); the path and the walls are both made from them.
  const SWING = 55 // how far off course the arrow gets before the first wall stops it, in px; each wall after is nearer the line
  const ROUND = 5 // how far a corner's rounding reaches each way, in points of the path (40 to a stretch)
  const turns = (run: number) => [[0, 0], ...(steps ?? []).map((_, k, all) => [(run * (k + 1)) / (all.length + 1.4), (k % 2 ? SWING : -SWING) * (1 - (0.72 * k) / Math.max(1, all.length - 1))]), [run, 0]]
  // One stretch between corners: straight but for a wiggle, or dead straight for the last one, home.
  const leg = (from: number[], to: number[], j: number, home: boolean) =>
    Array.from({ length: 40 }, (_, i) => {
      const t = (i + 1) / 40
      return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t + (home ? 0 : 7) * Math.sin(2 * Math.PI * t) * (j % 2 ? 1 : -1)]
    })
  const bounced = (x: number, dy: number, length: number, run: number) =>
    turns(run)
      .flatMap((turn, j, all) => (j ? leg(all[j - 1], turn, j, j === all.length - 1) : [turn]))
      // Each point becomes the average of itself and up to ROUND neighbours either side, which rounds the corners
      // off; fewer near the ends, so the path still starts and finishes where it did.
      .map((_, i, all) => {
        const reach = Math.min(ROUND, i, all.length - 1 - i)
        const near = all.slice(i - reach, i + reach + 1)
        return [0, 1].map((axis) => near.reduce((sum, point) => sum + point[axis], 0) / near.length)
      })
      .map(([along, across], i) => `${i ? 'L' : 'M'}${((x * along - dy * across) / length - lead).toFixed(1)} ${(h / 2 + (dy * along + x * across) / length).toFixed(1)}`)
      .join('')
  // Each wall: where it is, which side of the line, and when the arrow reaches it, as a share of its flight (the
  // arrow moves at a steady pace, so that is its share of the path's length).
  const walls = $derived.by(() => {
    if (!steps || !w) return []
    // ponytail: assumes the outcome is level with the prompt (halfway down), so along is x and across is y; turn
    // the corners as the path does if a walled arrow ever has to run at an angle.
    const [fa, fb] = outcomes[0]
    const length = Math.hypot(fa * w + lead, fb * h - h / 2)
    const corners = turns(length - RING - 3)
    const legs = corners.slice(1).map((turn, j) => {
      const points = [corners[j], ...leg(corners[j], turn, j + 1, j + 2 === corners.length)]
      return points.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0)
    })
    const whole = legs.reduce((sum, l) => sum + l, 0)
    let gone = 0
    return steps.map((label, k) => ({ label, x: corners[k + 1][0] - lead, y: h / 2 + corners[k + 1][1], up: k % 2 === 0, at: (gone += legs[k]) / whole }))
  })
  const halves = (label: string) => {
    const spaces = [...label.matchAll(/ /g)].map((m) => m.index)
    const cut = spaces.sort((a, b) => Math.abs(a - label.length / 2) - Math.abs(b - label.length / 2))[0]
    return cut === undefined ? [label] : [label.slice(0, cut), label.slice(cut + 1)]
  }
  // On a phone the labels are narrower, on as many lines of about 16 letters as that takes, each line about as long
  // as the others.
  const wrapped = (label: string) => {
    const count = Math.ceil(label.length / 16)
    const lines = ['']
    for (const word of label.split(' ')) {
      const line = lines[lines.length - 1]
      if (line && lines.length < count && line.length + 1 + word.length / 2 > label.length / count) lines.push(word)
      else lines[lines.length - 1] = line ? `${line} ${word}` : word
    }
    return lines
  }
  // Where a wall's label goes: just past its corner, above it or below. On a phone the corners are close enough
  // together that two labels on the same side would run into each other, so the first two, whose corners are the
  // furthest out, are moved further out still, and a label above ends at its corner however many lines it has.
  const labelled = $derived(
    walls.map((wall, k) => {
      const lines = narrow ? wrapped(wall.label) : halves(wall.label)
      const leading = narrow ? 13 : 15
      const out = narrow ? (k < 2 ? 26 : 14) : 14 // from the corner to the nearest line
      return { ...wall, lines, leading, y: wall.y + (wall.up ? -out - (lines.length - 1) * leading : out + 10) }
    }),
  )
  const arrows = $derived(
    outcomes.map(([fx, fy, waves, size, around]) => {
      const x = fx * w + lead // measured from where the arrows start
      const y = fy * h
      const dy = y - h / 2
      const length = Math.hypot(x, dy)
      const short = 1 - (ring ? RING + 3 : GAP) / length
      // A sine wave pushed sideways off the straight line. It fades to nothing at both ends (sin²), so the
      // arrow leaves the prompt cleanly and its head still points at the X.
      // A swerve: nearing the outcome to avoid, the arrow turns away from its line, passes on the far side of
      // that outcome, and turns back.
      const run = length * short
      const acx = (outcomes[around]?.[0] ?? 0) * w + lead
      const acy = (outcomes[around]?.[1] ?? 0) * h - h / 2
      const r = (acy * x - acx * dy) / length // the outcome's distance from the line; its sign is the side
      const mid = (acx * x + acy * dy) / length / run // how far along the line the arrow passes it
      let d = ''
      if (steps) return { x: x - lead, y, d: bounced(x, dy, length, run) }
      for (let i = 0; waves && i <= STEPS; i++) {
        const t = i / STEPS
        const off = size * length * Math.sin(waves * 2 * Math.PI * t) * Math.sin(Math.PI * t) ** 2
        const near = around === undefined ? 0 : Math.cos((Math.PI / 2) * Math.min(1, Math.abs(t - mid) * (run / SWERVE))) ** 2
        const along = run * t
        const across = off + (r + Math.sign(r) * 5 * X) * near
        const px = (x * along - dy * across) / length - lead
        const py = h / 2 + (dy * along + x * across) / length
        d += `${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`
      }
      return { x: x - lead, y, d }
    }),
  )
</script>

<!-- A click anywhere but on the card closes it, as does clicking out of this frame altogether. -->
<svelte:window onclick={close} onblur={close} onkeydown={(e) => e.key === 'Escape' && close()} />

<main class:ring bind:this={main} bind:clientWidth={mainWidth}>
  <h2>{heading}</h2>

  <p class="prompt" bind:clientWidth={promptWidth}>“{narrow ? prompt.replaceAll('\u00a0', ' ') : prompt}”</p>

  <div class="field" bind:clientWidth={w} bind:clientHeight={h}>
    {#if !ring}
      <!-- Stretched to fit its box; the stroke keeps its width regardless. -->
      <svg class="blob" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          vector-effect="non-scaling-stroke"
          d={BLOB}
        />
      </svg>
    {/if}
    {#if w}
      {#key plays}
        <svg class="arrows" class:going viewBox="0 0 {w} {h}" role="group" aria-label={ring ? 'An arrow straight from the prompt to one outcome' : `An arrow from the prompt to each of ${arrows.filter((a) => a.d).length} different possible outcomes, and one more outcome that no arrow reaches`}>
          {#if ring}
            <path class="ring" d={space} />
          {/if}
          {#each arrows as a, i}
            {@const show = (e: Event) => (e.stopPropagation(), (opener = e.currentTarget as SVGGElement), (byHand = true), (open = i))}
            <g
              class="outcome"
              class:lone={!a.d}
            class:hinted={i === hint && plays === 0}
              class:waiting={!landed}
              style="--takes: {takes(i)}ms; --starts: {i * STAGGER}ms; --lands: {a.d ? lands(i) : allLand + FADE}ms; --fade: {FADE}ms; --throb: {THROB}ms"
              class:on={active === i || open === i}
              role="button"
              aria-label={plans[i].title}
              aria-haspopup="dialog"
              tabindex={landed ? 0 : -1}
              onclick={show}
              onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), show(e))}
              onpointerenter={() => (active = i)}
              onpointerleave={() => (active = null)}
            >
              {#if a.d}
                <!-- Invisible and wide: a 2px line is too thin a target. -->
                <path class="hit" d={a.d} />
                <!-- The line is measured as 1 long, so a dash of 1 can be slid along it to draw it. The head is a
                     chevron with its point at 0,0, set on the line's far end and turned to face along it (see .head);
                     during the play it rides the end of the line as it is drawn. -->
                <path class="arrow" d={a.d} pathLength="1" />
                <path class="head" d="M-8 -4 0 0 -8 4" style="offset-path: path('{a.d}')" />
              {/if}
              <circle class="hit" cx={a.x} cy={a.y} r={2 * X} />
              <path class="x" d="M{a.x - X} {a.y - X}l{2 * X} {2 * X}m0 {-2 * X}l{-2 * X} {2 * X}" />
            </g>
          {/each}
          <!-- A wall is not drawn, only named: its step is written just past the corner it makes. It appears a moment
               before the arrow gets there. -->
          {#each labelled as wall}
            <g class="wall" style="--at: {wall.at * BOUNCED}ms">
              <!-- Drawn text doesn't wrap by itself, so the label is broken into lines here: in two at the space
                   nearest its middle, or into more and narrower ones on a phone. -->
              <text x={wall.x} y={wall.y}>
                {#each wall.lines as line, n}<tspan x={wall.x} dy={n ? wall.leading : 0}>{line}</tspan>{/each}
              </text>
            </g>
          {/each}
        </svg>
      {/key}
      <!-- The name of the outcome being pointed at, just above its X, kept inside the widget's right edge. -->
      {#if active !== null && open === null}
        <div class="name" bind:clientWidth={nameWidth} style="left: {Math.min(arrows[active].x, w + 24 - nameWidth / 2)}px; top: {arrows[active].y - X - 8}px">
          {plans[active].title}
        </div>
      {/if}
    {/if}
  </div>

  {#if landed && !REDUCED}
    <button class="replay" onclick={replay}>
      <svg viewBox="0 0 32 32" width="14" height="14" aria-hidden="true"><path d="M7 16a9 9 0 1 0 3-6.7M10 3v7h7" /></svg>
      Replay animation
    </button>
  {/if}

  {#if open !== null}
    {@const plan = plans[open]}
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions (the click is only caught here so it doesn't close the card) -->
    <div class="tip" role="dialog" tabindex="-1" aria-label={plan.title} style="width: {TIP}px" onclick={(e) => e.stopPropagation()}>
      {#if roomy && picture}
        <div class="picture">{@render picture(open)}</div>
      {:else if roomy}
        <img src={plan.image} alt="" width="292" height="270" />
      {/if}
      <div>
        <strong>{plan.title}</strong>
        <ul>
          {#each plan.decisions as decision}
            <li>{decision}</li>
          {/each}
        </ul>
      </div>
      <button bind:this={closer} aria-label="Close" onclick={close}>
        <svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true"><path d="M8 8l16 16M24 8L8 24" /></svg>
      </button>
    </div>
  {/if}
</main>

<style>
  /* The page shows through: the widget has no background of its own. */
  :global(body) {
    background: none;
  }
  /* AO design system tokens, as in the other widgets. DIN OT is licensed, so Barlow stands in. */
  main {
    --background: #f9f9f9;
    --card: #fff; /* the design system's surface for cards */
    --foreground: #4c4845;
    --heading: #2d2d2d;
    --mid-grey: #757575;
    --grey: #c3c3c3;
    --light-blue: #c1dfeb;
    --blue: #68ccf4;
    --teal: #16cbc4;
    --success: #00a79a;
    --border: #e5e5e5;
    --primary: #fd4d57;
    --light-red: #fecacd;
    --line: 2px; /* one weight for every drawn line */

    /* Labels over the prompt and the outcomes; below them, the prompt centered beside the drawing. */
    position: relative; /* the card is placed over its middle */
    display: grid;
    grid-template-columns: fit-content(56%) 1fr; /* the prompt is as wide as its text, up to 56%: one line in a full-width embed */
    grid-template-rows: auto 1fr;
    gap: 8px 0; /* no column gap: the arrows start at the prompt's edge (see `lead`) */
    height: 300px; /* the card over its middle is at most a few px shorter: check it still fits if a card gains text */
    padding: 24px;
    font-family: 'DIN OT', 'din-ot', 'Barlow', system-ui, sans-serif;
  }

  /* The prompt's column is never narrower than "account creation" makes it, so that a shorter prompt doesn't leave
     more room for the drawing: the blob is the same size in every telling. Nothing shows; this only holds the
     column open, and a shorter prompt sits at its left-hand side, so the whole drawing fills the widget's width as the
     longer one does. */
  main::before {
    content: '';
    grid-area: 1 / 1;
    width: 194px; /* 17 letters of the prompt's type, and its 10px of padding */
  }

  /* AO eyebrow pattern, small, sitting over the middle of the blob and kept narrow, on two lines. In the ring
     telling the blob closes in to a small circle there, and the heading is then centred over that. */
  h2 {
    grid-column: 2;
    margin: 0 0 0 44%; /* the blob starts 44% of the way across this column (see .blob) */
    padding-inline: max(0px, 28% - 80px); /* 160px of text, in the middle of the blob's 56% */
    font-size: 12px;
    font-weight: 600;
    line-height: 16px;
    letter-spacing: 0.1em;
    text-align: center;
    text-transform: uppercase;
    color: var(--mid-grey);
  }

  /* The prompt, as something said: quoted and quiet, as on the sandwich widget. The arrows start at its right edge. */
  .prompt {
    grid-row: 2;
    align-self: center;
    justify-self: start;
    width: min-content; /* as narrow as its longest unbreakable run, so the caller chooses the line breaks with non-breaking spaces */
    margin: 0;
    padding-right: 10px;
    font: 18px/1.5 'JetBrains Mono', ui-monospace, monospace;
    color: var(--mid-grey);
    text-align: center;
    overflow-wrap: break-word; /* not `anywhere`, which would let min-content shrink to one letter */
  }

  /* Everything right of the prompt: the blob of possible outcomes, with the arrows and Xs drawn over it. */
  .field {
    grid-row: 2;
    position: relative;
    min-width: 0;
  }
  /* A tinted fill with a darker border of the same hue. */
  .blob {
    position: absolute;
    inset: 2% 0 2% 44%;
    width: 56%;
    height: 96%;
    overflow: visible;
    fill: var(--light-blue);
    stroke: var(--blue);
    stroke-width: var(--line);
  }
  /* Only the drawn ring: <main> has this class too, in the ring telling, and would pass a blue stroke down to
     everything drawn inside it, such as the sandwich on a card. */
  path.ring {
    stroke-width: var(--line);
    stroke-linejoin: round; /* the outline is many short segments */
    fill: var(--light-blue);
    stroke: var(--blue);
  }
  .arrows {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    fill: none;
    stroke-width: var(--line);
  }
  /* An arrow, its head, its X take their colour from the group, so they change together. */
  .outcome {
    cursor: pointer;
    color: var(--primary);
    outline: none; /* the hover state below is also the keyboard focus indicator */
    stroke: currentColor;
    transition: color 200ms;
  }
  .outcome:is(.on, :focus-visible) {
    stroke-width: 3px;
  }
  /* The rest fade back, so the hovered one stands out. */
  .arrows:has(.on, :focus-visible) .outcome:not(.on, :focus-visible) {
    color: var(--light-red);
  }
  /* The outcome that was wanted, which no arrow reaches, is an X in the design system's success green. */
  .outcome.lone {
    color: var(--success);
    stroke-width: 3px;
  }
  .arrows:has(.on, :focus-visible) .lone:not(.on, :focus-visible) {
    color: var(--teal);
  }
  .outcome.lone:is(.on, :focus-visible) {
    stroke-width: 4px;
  }
  /* In the ring telling the arrow reaches the wanted outcome, so both are that green, at the usual weight. */
  main.ring .outcome {
    color: var(--success);
  }
  /* Its X is as heavy as the wanted outcome's in the other telling; the arrow stays at the usual weight. */
  main.ring .x {
    stroke-width: 3px;
  }
  main.ring .outcome:is(.on, :focus-visible) .x {
    stroke-width: 4px;
  }
  /* The play: until it starts nothing that an arrow leads to is drawn; then each line is drawn along its length,
     one setting off after another and each at its own pace, with its head on the tip, and its X fades in as the
     line arrives. */
  .head {
    offset-distance: 100%;
    offset-rotate: auto;
    stroke-linecap: square;
  }
  .waiting,
  .waiting .hit {
    pointer-events: none;
  }
  .arrows:not(.going) .waiting {
    visibility: hidden;
  }
  .going .arrow {
    stroke-dasharray: 1;
    animation: flow var(--takes) linear var(--starts) both; /* a steady pace, start to finish */
  }
  .going .head {
    animation:
      ride var(--takes) linear var(--starts) both,
      appear 0s var(--starts) both; /* not there until its line sets off */
  }
  .going .outcome .x {
    animation: appear var(--fade) cubic-bezier(0, 0, 0.2, 1) var(--lands) both;
  }
  @keyframes ride {
    from {
      offset-distance: 0%;
    }
  }
  @keyframes flow {
    from {
      stroke-dashoffset: 1;
    }
  }
  /* Nothing in the drawing animates, whatever a rule above or below gives it: with only their durations cut to
     nothing (app.css), the Xs and the walls' labels would still wait out their delays before showing. */
  @media (prefers-reduced-motion: reduce) {
    .arrows.going :global(*) {
      animation: none !important;
    }
  }
  .wall {
    stroke: none;
    pointer-events: none;
  }
  .wall text {
    fill: var(--mid-grey);
    font-size: 12px;
    font-weight: 600;
    text-anchor: middle;
  }
  .arrows:not(.going) .wall {
    visibility: hidden;
  }
  .going .wall {
    animation: appear 250ms cubic-bezier(0, 0, 0.2, 1) calc(var(--at) - 350ms) both;
  }
  /* A narrow embed, as on a phone. The prompt is smaller and one word wide (see `narrow`), and its column is no
     longer held open, so the drawing gets most of the width. The walls' labels are smaller, and laid out to keep
     clear of each other (see `labelled`). */
  @media (max-width: 480px) {
    main {
      padding: 20px 12px;
    }
    main::before {
      width: 0;
    }
    h2 {
      padding-inline: 0;
      font-size: 10px;
      line-height: 14px;
      letter-spacing: 0.06em;
    }
    .prompt {
      padding-right: 6px;
      font-size: 13px;
    }
    .wall text {
      font-size: 10px;
    }
  }
  .hit {
    stroke: transparent;
    stroke-width: 16px;
    pointer-events: stroke;
  }
  circle.hit {
    stroke: none;
    pointer-events: fill;
  }
  /* The hinted X, once it has faded in: up to half as big again (its lines thickening with it) and back. */
  .going .outcome.hinted:not(.lone) .x {
    transform-box: fill-box;
    transform-origin: center;
    animation:
      appear var(--fade) cubic-bezier(0, 0, 0.2, 1) var(--lands) both,
      throb var(--throb) cubic-bezier(0.4, 0, 0.2, 1) calc(var(--lands) + var(--fade));
  }
  @keyframes throb {
    50% {
      transform: scale(1.5);
    }
  }
  .arrow {
    stroke-linejoin: round; /* the curve is many short segments */
  }
  .x {
    stroke-linecap: square;
  }
  /* Tucked into the bottom right corner: an icon and a small label in the eyebrow style, red on hover like the
     other icon buttons. */
  .replay {
    position: absolute;
    right: 8px;
    bottom: 4px;
    display: flex;
    gap: 6px;
    align-items: center;
    padding: 4px;
    border: 0;
    background: none;
    font: inherit;
    font-size: 11px;
    font-weight: 600;
    line-height: 14px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--mid-grey);
    cursor: pointer;
    transition: color 200ms;
    animation: appear 200ms cubic-bezier(0, 0, 0.2, 1);
  }
  .replay:hover {
    color: var(--primary);
  }
  .replay:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
  }
  .replay svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 3;
  }

  /* The name of a pointed-at outcome: a small white tag, in the manner of the card. */
  .name {
    position: absolute;
    translate: -50% -100%;
    padding: 4px 8px;
    border: 1px solid var(--border);
    background: var(--card);
    box-shadow: 0 2px 8px rgb(0 0 0 / 0.08);
    font-size: 12px;
    font-weight: 600;
    line-height: 16px;
    white-space: nowrap;
    color: var(--heading);
    pointer-events: none;
    animation: appear 200ms cubic-bezier(0, 0, 0.2, 1);
  }

  /* The card for a clicked outcome, over the middle of the widget. */
  .tip {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 1;
    translate: -50% -50%;
    box-sizing: border-box;
    display: flex;
    gap: 14px;
    padding: 12px 44px 12px 12px; /* room on the right for the close button */
    border: 1px solid var(--border);
    border-left: 2px solid var(--primary); /* as on the sandwich widget's cards */
    background: var(--card);
    box-shadow: 0 4px 16px rgb(0 0 0 / 0.08); /* subtle: the border does most of the lifting */
    font-size: 13px;
    line-height: 17px;
    color: var(--foreground);
    animation: appear 200ms cubic-bezier(0, 0, 0.2, 1); /* the system's timing and easing for things entering */
  }
  @keyframes appear {
    from {
      opacity: 0;
    }
  }
  /* An icon-only button, as on the abstraction widget: no border, the icon turning red on hover. */
  .tip button {
    position: absolute;
    top: 4px;
    right: 4px;
    display: grid;
    padding: 8px;
    border: 0;
    background: none;
    color: var(--heading);
    cursor: pointer;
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
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
  }
  .tip .picture {
    flex: none;
    width: 292px; /* as the images */
    height: 270px;
  }
  .tip img {
    flex: none;
    border: 1px solid var(--border); /* the pale screens would otherwise melt into the card */
  }
  /* The system's h6, a step down in size. */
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
</style>
