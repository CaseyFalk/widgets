<script lang="ts">
  import { onMount } from 'svelte'
  // The code shown below each level, highlighted while building (see "highlight" in vite.config.ts).
  import belowCpp from '../snippets/below-cpp.s?highlight'
  import belowJavaScript from '../snippets/below-javascript.cc?highlight'
  import belowReactDOMProperties from '../snippets/below-react-dom-properties.js?highlight'
  import belowReactDOMComponent from '../snippets/below-react-dom-component.js?highlight'
  import belowReactHostConfig from '../snippets/below-react-host-config.js?highlight'
  import belowReact from '../snippets/below-react.js?highlight'
  import belowShadcnUi from '../snippets/below-shadcn-ui.jsx?highlight'
  import shadcnUiExpression from '../snippets/expression-shadcn-ui.jsx?raw'
  import shadcnUiExpressionHtml from '../snippets/expression-shadcn-ui.jsx?highlight'
  import ScrollArea from './ScrollArea.svelte'
  import { createFragment, fragmentAt, type Fragment } from './scatter'
  import processorImage from './assets/processor.jpg'

  // Each level's expression appears word for word in the code below the level above it, so the stops form one
  // chain, and the zoom between two levels moves between those matching pieces of text. The chain stops at the prompt,
  // as nothing shows how a prompt turns into code.
  // - shadcn/ui, React and Chromium code is copied from the linked commits. shadcn/ui's has its TypeScript types removed,
  //   and React's has its Flow types and dev-only checks removed.
  // - The assembly is real clang output for a small copy of the Chromium loop on ARM64, with no optimization. The machine
  //   code is its encoding.
  const LEVELS = [
    {
      name: 'Machine code',
      expression: '00010001 00000000 00000101 00001000',
      below: {
        title: 'Below machine code',
        source: { name: 'Binary source', href: 'https://simple.wikipedia.org/wiki/Computer' },
        image: processorImage,
      },
    },
    {
      name: 'Assembly',
      expression: 'add w8, w8, #1',
      below: { title: 'Assembled into machine code', code: '00010001 00000000 00000101 00001000' },
    },
    {
      name: 'C++',
      expression: '++index',
      below: {
        title: 'Compiled to assembly',
        html: belowCpp,
      },
    },
    {
      name: 'JavaScript',
      expression: 'node.setAttribute(name, value);',
      below: {
        title: 'Implemented in C++',
        source: {
          name: 'Chromium source',
          href: 'https://github.com/chromium/chromium/blob/bad97741525c6b1e90d4641de9834d35e86bc354/third_party/blink/renderer/core/dom/attribute_collection.h#L206-L236',
        },
        html: belowJavaScript,
      },
    },
    {
      name: 'React DOM Properties',
      expression: 'setValueForAttribute(domElement, attributeName, value);',
      below: {
        title: 'Implemented in JavaScript',
        source: {
          name: 'React source',
          href: 'https://github.com/facebook/react/blob/76baa3b5434fad315ece9cfd4d20d7a8d6c34a25/packages/react-dom-bindings/src/client/DOMPropertyOperations.js#L105-L136',
        },
        html: belowReactDOMProperties,
      },
    },
    {
      name: 'React DOM Component',
      expression: 'setProp(domElement, tag, propKey, propValue, props, null);',
      below: {
        title: 'Implemented in JavaScript',
        source: {
          name: 'React source',
          href: 'https://github.com/facebook/react/blob/76baa3b5434fad315ece9cfd4d20d7a8d6c34a25/packages/react-dom-bindings/src/client/ReactDOMComponent.js#L396-L984',
        },
        html: belowReactDOMComponent,
      },
    },
    {
      name: 'React Host Config',
      expression: 'setInitialProperties(domElement, type, props);',
      below: {
        title: 'Implemented in JavaScript',
        source: {
          name: 'React source',
          href: 'https://github.com/facebook/react/blob/76baa3b5434fad315ece9cfd4d20d7a8d6c34a25/packages/react-dom-bindings/src/client/ReactDOMComponent.js#L1165-L1225',
        },
        html: belowReactHostConfig,
      },
    },
    {
      name: 'React',
      expression: '<Input id="name" type="text" placeholder="John Doe" required />',
      below: {
        title: 'Implemented in JavaScript',
        source: {
          name: 'React source',
          href: 'https://github.com/facebook/react/blob/76baa3b5434fad315ece9cfd4d20d7a8d6c34a25/packages/react-reconciler/src/ReactFiberCompleteWork.js#L1412-L1437',
        },
        html: belowReact,
      },
    },
    {
      name: 'shadcn/ui',
      expression: shadcnUiExpression.trimEnd(),
      below: {
        title: 'Implemented in React',
        source: {
          name: 'shadcn/ui source',
          href: 'https://github.com/shadcn-ui/ui/blob/8a3536678a528cc012b9e62484290e79d0be410f/apps/v4/registry/new-york-v4/blocks/signup-01/components/signup-form.tsx#L17-L76',
        },
        html: belowShadcnUi,
      },
    },
    {
      name: 'Prompt',
      expression: '"Let people create an account and make it snazzy!!"',
      below: { title: 'Generated by AI', shrug: '¯\\_(ツ)_/¯' },
    },
  ]
  const LAST_STOP = LEVELS.length - 1
  const FIRST_SHOWN = LEVELS.findIndex(({ name }) => name === 'Assembly')
  const CODE_HTML = LEVELS.map(({ below }) => below.html ?? below.code ?? '')
  // Each expression is copied out of the highlighted code containing it, so its colors match. The prompt is plain text,
  // and the one below it isn't in any code, so it's highlighted on its own.
  const EXPRESSION_HTML = LEVELS.map(({ expression }, stop) => {
    if (stop === LAST_STOP) return expression
    if (stop === LAST_STOP - 1) return shadcnUiExpressionHtml
    const code = document.createElement('code')
    code.innerHTML = CODE_HTML[stop + 1]
    const copy = document.createElement('div')
    copy.append(rangeOf(code, expression).cloneContents())
    return copy.innerHTML
  })

  // One camera position runs along the whole chain: 8 is at rest on level 8, and 7.5 is halfway from level 8 to level 7.
  // Everything on screen is worked out from it, and a press only changes where it's heading. So a press can't restart
  // or cut anything short, and at most two levels are ever on screen.
  const ACCELERATION = 4 // In levels per second per second. This sets a single zoom to about a second.
  const MAX_SPEED = 6 // In levels per second. Longer runs go faster, up to this.
  // The line disappears between these speeds, as it would otherwise flash past several times a second. Everything
  // else keeps a steady brightness at any speed, because it cross-fades. The last level is always slow enough to show it.
  const LINE_VISIBLE_SPEED = 3
  const LINE_HIDDEN_SPEED = 4.5
  const REDUCED_MOTION = matchMedia('(prefers-reduced-motion: reduce)').matches

  type Point = { x: number; y: number }
  type Zoom = {
    child: number // The lower level. The parent, one level up, shows the code containing the child's expression.
    expression: HTMLElement // In the child.
  } & (
    | {
        start: Point // Where the line sits in the parent's code, relative to where it ends as the child's expression.
        startScale: number
      }
    | { fragments: Fragment[] } // The prompt has no code to come from, so the line disintegrates instead.
  )

  const ramp = (value: number, from: number, to: number) => Math.min(1, Math.max(0, (value - from) / (to - from)))
  const smooth = (amount: number) => amount * amount * (3 - 2 * amount)

  let index = $state(FIRST_SHOWN) // Where the camera is heading, which the indicator shows straight away.
  let shown = $state(FIRST_SHOWN) // The level screen readers are told about, which changes once the camera arrives.
  let camera = FIRST_SHOWN
  let velocity = 0
  let lastFrame = 0
  let moving = false
  let zoom: Zoom | null = null
  let viewsEl: HTMLElement
  let flyerEl: HTMLElement
  let flyerTint: HTMLElement
  let flyerCode: HTMLElement
  let scatterEl: HTMLCanvasElement
  const views: HTMLElement[] = []

  onMount(draw)

  function zoomBy(delta: number) {
    index += delta
    if (REDUCED_MOTION) {
      camera = shown = index
      draw()
    } else if (!moving) {
      moving = true
      lastFrame = performance.now()
      requestAnimationFrame(frame)
    }
  }

  // Heads for the destination, slowing just soon enough to stop there. With more than a level to go, both the speed
  // and how quickly it changes grow with the distance, so a long run takes little longer than a single zoom.
  function advance(camera: number, velocity: number, destination: number, seconds: number) {
    const distance = destination - camera
    const far = Math.max(1, Math.abs(distance))
    // The speed it can stop from in whole frames, so that it doesn't overshoot and show the next zoom for a moment.
    const step = ACCELERATION * seconds
    const stoppable = Math.sqrt(2 * ACCELERATION * Math.min(1, Math.abs(distance)) + step * step) - step
    const speed = Math.min(MAX_SPEED, stoppable * far)
    const limit = ACCELERATION * Math.max(far, Math.abs(velocity)) * seconds
    velocity += Math.min(limit, Math.max(-limit, Math.sign(distance) * speed - velocity))
    camera += velocity * seconds
    // Close enough to stop within a frame or two, which a longer frame needs to allow for or it jitters around the end.
    const arrived = Math.abs(destination - camera) <= 2 * step * seconds && Math.abs(velocity) <= 2 * step
    return arrived ? { camera: destination, velocity: 0 } : { camera, velocity }
  }

  function frame(now: number) {
    const seconds = Math.min(now - lastFrame, 50) / 1000 // Capped so a stalled frame doesn't become a jump.
    lastFrame = now
    ;({ camera, velocity } = advance(camera, velocity, index, seconds))
    camera = Math.min(LAST_STOP, Math.max(0, camera)) // Stopping can overshoot slightly, but there's nothing past the ends.
    moving = camera !== index || velocity !== 0
    if (moving) requestAnimationFrame(frame)
    else shown = index
    draw()
  }

  // A range over the given text, which syntax highlighting may have split across several elements.
  function rangeOf(root: Element, text: string) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    const nodes: Text[] = []
    while (walker.nextNode()) nodes.push(walker.currentNode as Text)
    const start = nodes.map((node) => node.data).join('').indexOf(text)
    const end = start + text.length
    const range = document.createRange()
    let offset = 0
    for (const node of nodes) {
      const nodeEnd = offset + node.length
      if (start >= offset && start < nodeEnd) range.setStart(node, start - offset)
      if (end > offset && end <= nodeEnd) range.setEnd(node, end - offset)
      offset = nodeEnd
    }
    return range
  }

  const expressionOf = (view: HTMLElement) => view.querySelector<HTMLElement>('.expression')!

  // Puts just these levels on screen, at rest.
  function showOnly(stops: number[]) {
    views.forEach((view, stop) => {
      view.style.visibility = stops.includes(stop) ? 'visible' : 'hidden'
      view.style.opacity = expressionOf(view).style.opacity = ''
      view.inert = stops.length > 1
    })
  }

  // A copy of the matching line (the flyer) sits where the child's expression will be, and starts out moved and
  // shrunk to sit exactly on top of the original in the parent's code. The original hides, so the line itself appears
  // to move between the two. The prompt has no code to come from, so there the line disintegrates instead.
  function prepareZoom(child: number): Zoom {
    showOnly([child, child + 1])
    const expression = expressionOf(views[child])
    const text = LEVELS[child].expression
    const targetRange = rangeOf(expression, text)
    const targetRect = targetRange.getBoundingClientRect()
    const code = views[child + 1].querySelector('pre code')
    scatterEl.style.visibility = code ? 'hidden' : 'visible'
    if (!code) {
      flyerEl.style.visibility = 'hidden'
      CSS.highlights?.delete('flying-line')
      return { child, expression, fragments: shatter(expression, targetRect) }
    }
    const fontSize = parseFloat(getComputedStyle(expression).fontSize)
    const area = viewsEl.getBoundingClientRect()
    const sourceRange = rangeOf(code, text)
    flyerCode.replaceChildren(sourceRange.cloneContents())
    Object.assign(flyerEl.style, {
      visibility: 'visible',
      left: `${targetRect.left - area.left}px`,
      top: `${targetRect.top - area.top}px`,
      fontSize: `${fontSize}px`,
      lineHeight: `${targetRect.height}px`,
    })
    CSS.highlights?.set('flying-line', new Highlight(sourceRange))
    const sourceRect = sourceRange.getBoundingClientRect()
    return {
      child,
      expression,
      start: { x: sourceRect.left - targetRect.left, y: sourceRect.top - targetRect.top },
      startScale: parseFloat(getComputedStyle(code).fontSize) / fontSize,
    }
  }

  // Redraws the expression's text exactly where it sits, in its own colors, and turns each pixel into a fragment.
  // Also sizes the canvas that the fragments are drawn on.
  function shatter(expression: HTMLElement, box: DOMRect) {
    const ratio = devicePixelRatio
    const canvasRect = scatterEl.getBoundingClientRect()
    scatterEl.width = canvasRect.width * ratio
    scatterEl.height = canvasRect.height * ratio
    scatterEl.getContext('2d')!.setTransform(ratio, 0, 0, ratio, 0, 0)

    const sheet = document.createElement('canvas')
    sheet.width = Math.ceil(box.width * ratio)
    sheet.height = Math.ceil(box.height * ratio)
    const context = sheet.getContext('2d', { willReadFrequently: true })!
    context.scale(ratio, ratio)
    const walker = document.createTreeWalker(expression, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode as Text
      const style = getComputedStyle(node.parentElement!)
      const range = document.createRange()
      range.selectNodeContents(node)
      const rect = range.getBoundingClientRect()
      context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
      context.fillStyle = style.color
      const ascent = context.measureText(node.data).fontBoundingBoxAscent
      context.fillText(node.data, rect.left - box.left, rect.top - box.top + ascent)
    }

    const { data } = context.getImageData(0, 0, sheet.width, sheet.height)
    const cell = Math.max(1, Math.round(ratio))
    const fragments: Fragment[] = []
    for (let py = 0; py < sheet.height; py += cell) {
      for (let px = 0; px < sheet.width; px += cell) {
        const at = (py * sheet.width + px) * 4
        if (data[at + 3] === 0) continue
        fragments.push(
          createFragment(
            {
              x: box.left - canvasRect.left + px / ratio,
              y: box.top - canvasRect.top + py / ratio,
              size: cell / ratio,
              color: `rgb(${data[at]} ${data[at + 1]} ${data[at + 2]})`,
              alpha: data[at + 3] / 255,
            },
            px / sheet.width,
          ),
        )
      }
    }
    return fragments
  }

  function drawFragments(fragments: Fragment[], amount: number) {
    const context = scatterEl.getContext('2d')!
    context.clearRect(0, 0, scatterEl.width, scatterEl.height)
    for (const fragment of fragments) {
      const { x, y, size, alpha } = fragmentAt(fragment, amount)
      if (alpha === 0) continue
      context.globalAlpha = alpha
      context.fillStyle = fragment.color
      context.fillRect(x, y, size, size)
    }
  }

  function draw() {
    if (Number.isInteger(camera)) {
      zoom = null
      showOnly([camera])
      flyerEl.style.visibility = 'hidden'
      scatterEl.style.visibility = 'hidden'
      CSS.highlights?.delete('flying-line')
      return
    }
    const child = Math.floor(camera)
    if (zoom?.child !== child) zoom = prepareZoom(child)
    const progress = child + 1 - camera // 0 at rest on the parent, 1 at rest on the child.

    // The two levels' brightness adds up to about the same throughout, so moving through many doesn't pulse.
    const fade = ramp(progress, 0.1, 0.9)
    views[child + 1].style.opacity = String(1 - fade)
    views[child].style.opacity = String(fade)

    const lineVisible = 1 - ramp(Math.abs(velocity), LINE_VISIBLE_SPEED, LINE_HIDDEN_SPEED)
    zoom.expression.style.opacity = String(1 - lineVisible)
    const away = 1 - progress
    if ('fragments' in zoom) {
      scatterEl.style.opacity = String(lineVisible)
      drawFragments(zoom.fragments, away)
      return
    }

    const { start, startScale } = zoom
    const scale = startScale + (1 - startScale) * progress
    flyerEl.style.transform = `translate(${start.x * away}px, ${start.y * away}px) scale(${scale})`
    flyerEl.style.opacity = String(lineVisible)
    flyerTint.style.opacity = String(smooth(ramp(progress, 0, 0.08)) * smooth(1 - ramp(progress, 0.92, 1)))
  }
</script>

<!-- Drawn here, as the AO toolkit has no magnifying glass. Even 2px lines with square ends on a 32px grid, to sit
     with the Carbon icons the design system uses. -->
{#snippet glass(plus: boolean)}
  <svg viewBox="0 0 32 32" width="18" height="18" aria-hidden="true">
    <circle cx="14" cy="14" r="10" />
    <path d="M21 21l8 8M9 14h10{plus ? 'M14 9v10' : ''}" />
  </svg>
{/snippet}

<main>
  <section class="control">
    <!-- aria-disabled rather than disabled, so keyboard focus isn't lost on reaching either end. -->
    <button aria-label="Zoom out" title="Zoom out" aria-disabled={index === LAST_STOP} onclick={() => index < LAST_STOP && zoomBy(1)}>
      {@render glass(false)}
    </button>
    <div class="track" aria-hidden="true" style="--p: {index / LAST_STOP}">
      <div class="stops">
        {#each LEVELS as _, i (i)}
          <span></span>
        {/each}
      </div>
      <span class="marker"></span>
    </div>
    <button aria-label="Zoom in" title="Zoom in" aria-disabled={index === 0} onclick={() => index > 0 && zoomBy(-1)}>
      {@render glass(true)}
    </button>
  </section>

  <p class="announcement" aria-live="polite">{LEVELS[shown].name}: {LEVELS[shown].expression}</p>

  <!-- All the levels share one grid cell and fade over the same code backdrop, which stays put. -->
  <section class="views" bind:this={viewsEl}>
    <div class="backdrop expression-backdrop"></div>
    <div class="backdrop code-backdrop"></div>
    {#each LEVELS as { name, expression, below }, stop (stop)}
      <div class="view" bind:this={views[stop]}>
        <div>
          <div class="heading"><h2 class="here">{name}</h2></div>
          <code class="expression tokens" style="--chars: {expression.length}">{@html EXPRESSION_HTML[stop]}</code>
        </div>
        <div>
          <div class="heading">
            <h2>{below.title}</h2>
            {#if below.source}
              <a href={below.source.href} target="_blank" rel="noopener">{below.source.name} ↗</a>
            {/if}
          </div>
          <div class="code tokens">
            {#if below.shrug}
              <p class="shrug" role="img" aria-label="Shrug">{below.shrug}</p>
            {:else if below.image}
              <img src={below.image} alt="A processor chip, seen from underneath, with rows of gold pins" />
            {:else}
              <ScrollArea label={below.title}>
                <pre><code>{@html CODE_HTML[stop]}</code></pre>
              </ScrollArea>
            {/if}
          </div>
        </div>
      </div>
    {/each}
    <div class="flyer" bind:this={flyerEl}>
      <span class="flyer-plate"><span class="flyer-tint" bind:this={flyerTint}></span></span>
      <code class="flyer-code tokens" bind:this={flyerCode}></code>
    </div>
    <canvas class="scatter" aria-hidden="true" bind:this={scatterEl}></canvas>
  </section>
</main>

<style>
  /* AO design system tokens. DIN OT is licensed, so Barlow stands in where it isn't available. */
  main {
    --background: #f9f9f9;
    --card: #ffffff;
    --foreground: #4c4845;
    --heading: #2d2d2d;
    --mid-grey: #757575;
    --border: #e5e5e5;
    --primary: #fd4d57;
    --accessible-red: #c43238;
    --font-body: 'DIN OT', 'din-ot', 'Barlow', system-ui, sans-serif;
    --font-mono: 'JetBrains Mono', ui-monospace, monospace;
    /* The design system's dark mode surface and accents, for the code. */
    --code-bg: #1a1917;
    --code-text: #f3f3f3;
    --code-muted: #a1a1a1;
    --code-teal: #50c2be;
    --code-gold: #eacea3;
    --code-blue: #68ccf4;
    --pad: 24px;

    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    padding: var(--pad);
    font-family: var(--font-body);
    color: var(--foreground);
  }

  .heading {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0 16px;
    margin-bottom: 8px;
  }
  /* AO eyebrow pattern. */
  h2 {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 18px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--mid-grey);
  }
  h2.here {
    color: var(--accessible-red);
  }
  a {
    font-size: 13px;
    line-height: 18px;
    color: var(--accessible-red);
  }
  a:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
  }

  /* --- slider --- */
  /* The track sits between the two buttons. */
  .control {
    --end-gap: 10px;
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 4px;
  }
  /* Icon-only buttons, as on atomicobject.com/contact: a 40px circle with an 18px icon, without its shadow. */
  button {
    display: grid;
    padding: 11px;
    border: 0;
    border-radius: 50%;
    background: none;
    color: var(--heading);
    cursor: pointer;
  }
  button svg {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
  }
  button:not([aria-disabled='true']):hover {
    color: var(--primary);
  }
  button:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
  }
  button[aria-disabled='true'] {
    color: #c3c3c3;
    cursor: not-allowed;
  }
  /* A scale, not a meter: a line with a mark for each level, and a red marker on the current one. Mirrored, as the
     most abstract level is on the left. */
  .track {
    position: relative;
    height: 16px;
    transform: scaleX(-1);
  }
  .track::before {
    content: '';
    position: absolute;
    inset: 50% 0 auto;
    height: 1px;
    background: var(--mid-grey);
  }
  /* Inset so each mark's centre is where the marker stops. */
  .stops {
    position: absolute;
    inset: 4px 0;
    display: flex;
    justify-content: space-between;
    padding: 0 calc(var(--end-gap) - 1px);
  }
  .stops span {
    width: 2px;
    background: var(--mid-grey);
  }
  /* Heads for the destination as soon as a button is pressed. */
  .marker {
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(var(--end-gap) + (100% - 2 * var(--end-gap)) * var(--p));
    width: 6px;
    margin-left: -3px;
    background: var(--primary);
    transition: left 1s cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* --- content --- */
  /* For screen readers only: the views below hold two levels during a zoom. */
  .announcement {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .views {
    --expression-height: 48px;
    --code-height: 232px; /* Fits the longest code without scrolling, so the embed's height doesn't change. */
    position: relative;
    display: grid;
    grid-template: minmax(0, 1fr) / minmax(0, 1fr);
    container-type: inline-size;
  }
  .backdrop {
    position: absolute;
    right: 0;
    left: 0;
    background: var(--code-bg);
  }
  /* Starts below the level's name: its 18px line and 8px margin. */
  .expression-backdrop {
    top: 26px;
    height: var(--expression-height);
  }
  .code-backdrop {
    bottom: 0;
    height: var(--code-height);
  }
  .view {
    position: relative;
    grid-area: 1 / 1;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    grid-template-rows: auto 1fr;
    min-width: 0;
    visibility: hidden;
  }
  /* Keeps both pieces on their backdrops if a level's headings wrap on a narrow screen. */
  .view > :last-child {
    align-self: end;
  }
  /* The text that travels between a level's code and the next level's expression, at the expression's size. */
  .flyer {
    position: absolute;
    z-index: 1;
    display: grid;
    transform-origin: 0 0;
    pointer-events: none;
    visibility: hidden;
  }
  /* Extends past the views, as fragments drift upward and off to the sides of the text as they fade. */
  .scatter {
    position: absolute;
    top: -120px;
    left: -24px;
    z-index: 1;
    width: calc(100% + 48px);
    height: calc(100% + 120px);
    pointer-events: none;
    visibility: hidden;
  }
  /* Positioned so the text stays above the tint, which would otherwise cover it whenever it's partly transparent. */
  .flyer code {
    position: relative;
    grid-area: 1 / 1;
    justify-self: start;
    font-family: var(--font-mono);
    font-size: inherit;
    white-space: pre;
  }
  /* Keeps the light text readable while it crosses the gap between the backdrops, and can't be seen against them.
     Sits behind the text, just larger than it, so it doesn't move the text out of line with the code beneath it. */
  .flyer-plate {
    grid-area: 1 / 1;
    margin: -2px -6px;
    background: var(--code-bg);
  }
  .flyer-tint {
    display: block;
    height: 100%;
    background: color-mix(in srgb, var(--primary) 35%, var(--code-bg));
  }
  .flyer-code {
    color: var(--code-text);
  }
  /* Shrinks long expressions to fit on one line. A JetBrains Mono character is 0.6em wide. */
  .expression {
    display: block;
    height: var(--expression-height);
    padding: 8px 16px;
    font-family: var(--font-mono);
    font-size: min(24px, (100cqw - 32px) / var(--chars) / 0.61);
    line-height: 32px;
    white-space: pre;
    color: var(--code-text);
  }
  .code {
    display: flex;
    height: var(--code-height);
    color: var(--code-text);
  }
  /* Sized to fill the box's width. It's about 5.8em wide: eight narrow characters at 0.6em, and ツ at 1em. */
  .shrug {
    margin: auto;
    font-family: var(--font-mono);
    font-size: min(calc((100cqw - 48px) / 5.8), 180px);
    line-height: 1;
    white-space: nowrap;
  }
  /* The crop is positioned to keep the whole chip in frame. */
  .code img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 68%;
  }
  pre {
    width: max-content;
    min-width: 100%;
    margin: 0;
    padding: 16px;
  }
  pre code {
    font-family: var(--font-mono);
    font-size: 13px;
    line-height: 20px;
  }
  /* The original of the line while its copy is moving. */
  :global(::highlight(flying-line)) {
    color: transparent;
  }
  .tokens :global(.token.comment) {
    color: var(--code-muted);
  }
  .tokens :global(.token.keyword),
  .tokens :global(.token.class-name),
  .tokens :global(.token.tag) {
    color: var(--code-teal);
  }
  .tokens :global(.token.string),
  .tokens :global(.token.char),
  .tokens :global(.token.attr-value) {
    color: var(--code-gold);
  }
  .tokens :global(.token.number),
  .tokens :global(.token.function),
  .tokens :global(.token.attr-name) {
    color: var(--code-blue);
  }

  @media (max-width: 560px) {
    main {
      --pad: 16px;
    }
  }
</style>
