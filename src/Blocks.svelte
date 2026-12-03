<script lang="ts">
  /**
   * One implementation of the prompt, as the pieces it is made of. A block is a label, a size from 1 to 5, and
   * the labels of earlier blocks it connects to. Size is how much the piece settles on its own: 1 is a single
   * choice the agent had to make, 5 is a ready-made service that takes a whole area of choices away.
   */
  type Block = [label: string, size: number, ...links: string[]]
  type Implementation = { name: string; blocks: Block[] }
  let { prompt, implementations }: { prompt: string; implementations: Implementation[] } = $props()

  const SIDE = [0, 12, 18, 30, 54, 96] // a block's width in px, by size
  const LABELLED = 48 // blocks at least this wide, in px, have room for their name; the rest say it in the tooltip
  const STEPS = 400 // rounds of nudging the blocks apart; the layout has settled well before this

  let selected = $state(0)
  let active = $state<number | null>(null) // the block being hovered or focused
  let w = $state(0)
  let h = $state(0)

  // Lays the blocks out as a tangle: every pair pushes apart, connected pairs pull together, and everything
  // leans toward the middle. Nothing is random, so an implementation looks the same every time it is shown.
  const graph = $derived.by(() => {
    const { blocks } = implementations[selected]
    const index = new Map(blocks.map(([label], i) => [label, i]))
    const links = blocks.flatMap(([label, , ...to], i) =>
      to.map((other) => {
        const j = index.get(other)
        if (j === undefined || j >= i) throw new Error(`"${label}" links to "${other}", which is not an earlier block`)
        return [i, j]
      }),
    )
    const shrink = Math.min(1, Math.max(0.75, w / 600)) // somewhat smaller blocks in a narrow embed
    const nodes = blocks.map(([label, size], i) => {
      const side = SIDE[size] * shrink
      // Start on a spiral from the middle, in the order listed, so connected blocks begin near each other.
      const turn = i * 2.4
      const out = 14 * Math.sqrt(i)
      // r: a circle that contains the square, plus breathing room; blocks are kept this far apart
      return { label, size, side, r: side * 0.71 + 4, x: w / 2 + Math.cos(turn) * out * (w / h), y: h / 2 + Math.sin(turn) * out }
    })
    for (let step = 0; step < STEPS; step++) {
      const cool = 1 - step / STEPS
      const push = nodes.map(() => [0, 0])
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = 0; j < i; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.hypot(dx, dy) || 0.01
          const overlap = a.r + b.r - d
          const f = (overlap > 0 ? overlap * 0.5 : 0) + 2500 / (d * d)
          push[i][0] += (dx / d) * f
          push[i][1] += (dy / d) * f
          push[j][0] -= (dx / d) * f
          push[j][1] -= (dy / d) * f
        }
        // The lean to the middle is weaker sideways, so the tangle spreads to fill a wide box.
        push[i][0] += (w / 2 - a.x) * 0.012 * (h / w) ** 2
        push[i][1] += (h / 2 - a.y) * 0.012
      }
      for (const [i, j] of links) {
        const a = nodes[i]
        const b = nodes[j]
        const dx = b.x - a.x
        const dy = b.y - a.y
        const d = Math.hypot(dx, dy) || 0.01
        const f = (d - (a.r + b.r + 16)) * 0.06
        push[i][0] += (dx / d) * f
        push[i][1] += (dy / d) * f
        push[j][0] -= (dx / d) * f
        push[j][1] -= (dy / d) * f
      }
      nodes.forEach((n, i) => {
        n.x = Math.min(Math.max(n.x + push[i][0] * cool, n.side / 2 + 1), w - n.side / 2 - 1)
        n.y = Math.min(Math.max(n.y + push[i][1] * cool, n.side / 2 + 1), h - n.side / 2 - 1)
      })
    }
    return { nodes, links }
  })
  const tip = $derived(active === null ? null : graph.nodes[active])
</script>

<main>
  <h2>Prompt</h2>
  <p class="terminal">{prompt}</p>

  <h2>One way to build it: {graph.nodes.length} pieces</h2>
  <div class="graph" bind:clientWidth={w} bind:clientHeight={h}>
    {#if w}
      {#key selected}
        <svg viewBox="0 0 {w} {h}" aria-hidden="true">
          {#each graph.links as [a, b]}
            <line class:on={active === a || active === b} x1={graph.nodes[a].x} y1={graph.nodes[a].y} x2={graph.nodes[b].x} y2={graph.nodes[b].y} />
          {/each}
        </svg>
        {#each graph.nodes as n, i}
          <!-- Focusable so the names are reachable by keyboard and by tap. -->
          <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
          <div
            class="block"
            class:on={active === i}
            role="img"
            aria-label={n.label}
            tabindex="0"
            style="left: {n.x - n.side / 2}px; top: {n.y - n.side / 2}px; width: {n.side}px; height: {n.side}px"
            onpointerenter={() => (active = i)}
            onpointerleave={() => (active = null)}
            onfocus={() => (active = i)}
            onblur={() => (active = null)}
          >
            {#if n.side >= LABELLED}{n.label}{/if}
          </div>
        {/each}
      {/key}
      {#if tip}
        <!-- Kept clear of the sides, since a long name is wider than the block it belongs to. -->
        <p class="tip" style="left: {Math.min(Math.max(tip.x, 90), w - 90)}px; top: {tip.y - tip.side / 2 - 8}px">{tip.label}</p>
      {/if}
    {/if}
  </div>

  <div class="choices" role="group" aria-label="Implementation shown">
    {#each implementations as implementation, i}
      <button aria-pressed={selected === i} onclick={() => ((active = null), (selected = i))}>{implementation.name}</button>
    {/each}
  </div>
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
    --light-red: #fecacd;
    --teal: #16cbc4;
    --light-teal: #b3e5e1;
    --dark-teal: #417d86;
    --code-bg: #1a1917;
    --code-text: #f3f3f3;

    display: grid;
    grid-template-rows: auto auto auto 1fr auto; /* label, prompt, label, the tangle, the buttons */
    gap: 8px;
    height: 100dvh;
    min-height: 380px;
    padding: 24px;
    font-family: 'DIN OT', 'din-ot', 'Barlow', system-ui, sans-serif;
  }

  /* AO eyebrow pattern, scaled down where the embed is narrow. */
  h2 {
    margin: 0;
    font-size: clamp(12px, 3.4vw, 16px);
    font-weight: 600;
    line-height: 18px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--mid-grey);
  }
  .terminal + h2 {
    margin-top: 8px;
  }

  /* Flat and square, like the code blocks in the other widgets. */
  .terminal {
    justify-self: start;
    margin: 0;
    padding: 16px 14px;
    background: var(--code-bg);
    font: 14px/1.5 'JetBrains Mono', ui-monospace, monospace;
    color: var(--code-text);
    overflow-wrap: anywhere;
  }

  .graph {
    position: relative;
    min-height: 0;
    animation: appear 200ms cubic-bezier(0, 0, 0.2, 1);
  }
  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    stroke: var(--grey);
  }
  line.on {
    stroke: var(--primary);
    stroke-width: 2px;
  }
  /* A tinted fill with a darker border of the same hue, as on the outcomes widget. */
  .block {
    position: absolute;
    display: grid;
    place-items: center;
    overflow: hidden;
    border: 1.5px solid var(--teal);
    background: var(--light-teal);
    outline: none; /* the hover state below is also the focus indicator */
    font-size: 11px;
    font-weight: 600;
    line-height: 13px;
    text-align: center;
    color: var(--dark-teal);
    animation: appear 200ms cubic-bezier(0, 0, 0.2, 1);
    transition:
      border-color 200ms,
      background-color 200ms;
  }
  .block.on {
    border-color: var(--primary);
    background: var(--light-red);
  }
  @keyframes appear {
    from {
      opacity: 0;
    }
  }

  /* The design system's card surface, as on the outcomes widget's tooltip. */
  .tip {
    position: absolute;
    transform: translate(-50%, -100%);
    margin: 0;
    padding: 6px 10px;
    border: 1px solid var(--border);
    background: var(--card);
    box-shadow: 0 4px 16px rgb(0 0 0 / 0.08);
    font-size: 13px;
    line-height: 17px;
    white-space: nowrap;
    color: var(--foreground);
    pointer-events: none;
  }

  /* AO buttons: sharp corners, uppercase labels, a fill that swipes across on hover. */
  .choices {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  button {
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
  button::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: var(--heading);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 200ms;
  }
  button:hover,
  button[aria-pressed='true'] {
    color: var(--background);
  }
  button:hover::before,
  button[aria-pressed='true']::before {
    transform: scaleX(1);
  }
  button:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
  }
</style>
