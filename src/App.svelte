<script lang="ts">
  import { fade } from 'svelte/transition'
  import Prism from 'prismjs'
  import 'prismjs/components/prism-typescript'
  import 'prismjs/components/prism-jsx'
  import 'prismjs/components/prism-tsx'
  import 'prismjs/themes/prism-tomorrow.css'
  import { LEVELS } from './levels'
  import { parseSnippet } from './snippet'

  let index = $state(0)
  let open = $state<'prompt' | 'code'>('prompt')
  let resets = $state(0)

  const level = $derived(LEVELS[index])
  const files = $derived(
    level.files.map((file) => {
      const { code, owners } = parseSnippet(file.code)
      return { name: file.name, owners, html: Prism.highlight(code, Prism.languages.tsx, 'tsx') }
    }),
  )
  const allOwners = $derived(files.flatMap((file) => file.owners))
  const yourLines = $derived(allOwners.filter((o) => o === 'you').length)
  const aiLines = $derived(allOwners.filter((o) => o === 'ai').length)
  const words = $derived(level.prompt.trim().split(/\s+/).length)
</script>

<main>
  <section class="control">
    <input
      type="range"
      min="0"
      max={LEVELS.length - 1}
      step="1"
      bind:value={index}
      aria-label="Abstraction level"
      aria-valuetext={level.name}
      style="--p: {index / (LEVELS.length - 1)}"
    />
    <div class="stops" aria-hidden="true">
      {#each LEVELS as l, i (l.name)}
        <span class:reached={i <= index}></span>
      {/each}
    </div>
    <div class="ends"><span>← More abstract</span><span>More control →</span></div>
  </section>

  <section class="stage">
    <div class="inputs">
      <div class="panel flip" class:open={open === 'prompt'}>
        <h2>
          <button class="flip-toggle" aria-expanded={open === 'prompt'} onclick={() => (open = 'prompt')}>
            Your prompt
          </button>
          <span class="hint">{words} words</span>
        </h2>
        <!-- Old and new content share one grid cell so they cross-fade in place. -->
        <div class="stack" inert={open !== 'prompt'}>
          {#key index}
            <div class="layer" in:fade={{ duration: 200, delay: 100 }} out:fade={{ duration: 120 }}>
              <div class="prompt-text">
                {#each level.prompt.split('\n') as line}
                  <p class:bullet={line.startsWith('•')}>{line}</p>
                {/each}
              </div>
            </div>
          {/key}
        </div>
        {#if open !== 'prompt'}
          <span class="show" aria-hidden="true" in:fade={{ duration: 150, delay: 150 }}>← Show prompt</span>
        {/if}
      </div>
      <div class="panel flip" class:open={open === 'code'}>
        <h2>
          <button class="flip-toggle" aria-expanded={open === 'code'} onclick={() => (open = 'code')}>
            The AI’s code
          </button>
          {#if yourLines + aiLines > 0}
            <span class="hint key">
              <span class="swatch you"></span>From your prompt: {yourLines}
              <span class="swatch ai"></span>AI’s decisions: {aiLines}
            </span>
          {/if}
        </h2>
        <div class="stack" inert={open !== 'code'}>
          {#key index}
            <div class="layer" in:fade={{ duration: 200, delay: 100 }} out:fade={{ duration: 120 }}>
              <div class="code">
                {#each files as file (file.name)}
                  <!-- Tints sit behind the code: Prism tokens can span lines, so its HTML can't be split per line. -->
                  <div class="code-inner">
                    <div class="tints" aria-hidden="true">
                      {#each file.owners as owner}<span class={owner}></span>{/each}
                    </div>
                    <pre><code>{@html file.html}</code></pre>
                  </div>
                {/each}
              </div>
            </div>
          {/key}
        </div>
        {#if open !== 'code'}
          <span class="show" aria-hidden="true" in:fade={{ duration: 150, delay: 150 }}>Show code →</span>
        {/if}
      </div>
    </div>

    <div class="panel">
      <h2>Result <button class="hint reset" onclick={() => resets++}>Reset form</button></h2>
      <div class="result-body">
        <div class="stack canvas">
          {#key `${index}-${resets}`}
            <div class="layer" in:fade={{ duration: 200, delay: 100 }} out:fade={{ duration: 120 }}>
              <iframe src="./results/{level.result}/index.html" title="Form the AI built from this prompt"></iframe>
            </div>
          {/key}
        </div>
      </div>
    </div>
  </section>

  <section class="panel gaps">
    <h2>Gaps the AI filled <span class="hint">{level.gaps.length}</span></h2>
    <div class="stack">
      {#key index}
        <ul class="layer" in:fade={{ duration: 200, delay: 100 }} out:fade={{ duration: 120 }}>
          {#each level.gaps as gap (gap.label)}
            <li>
              <strong>{gap.label}:</strong>
              {gap.fill}
              {#if gap.forcedBy}<span class="forced">{gap.forcedBy}</span>{/if}
            </li>
          {/each}
        </ul>
      {/key}
    </div>
    <p class="gaps-note">Tagged items came from our instructions to the AI, not its own free choice.</p>
  </section>
</main>

<style>
  main {
    display: grid;
    gap: 12px;
    padding: 14px;
    border: 1px solid var(--line);
    background: var(--page);
  }

  h2 {
    margin: 0;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .hint {
    float: right;
    font-weight: 400;
    letter-spacing: 0;
    text-transform: none;
  }

  /* --- slider --- */
  .control {
    --thumb: 20px;
  }
  input[type='range'] {
    display: block;
    width: 100%;
    margin: 7px 0 0;
    appearance: none;
    height: 6px;
    border-radius: 999px;
    --stop: calc(var(--thumb) / 2 + (100% - var(--thumb)) * var(--p));
    background: linear-gradient(to right, var(--you) var(--stop), var(--surface) var(--stop));
    box-shadow: inset 0 0 0 1px var(--control);
    outline-offset: 6px;
    cursor: pointer;
  }
  input[type='range']::-webkit-slider-thumb {
    appearance: none;
    width: var(--thumb);
    height: var(--thumb);
    border-radius: 50%;
    background: var(--surface);
    border: 3px solid var(--you);
    box-shadow: 0 1px 6px rgb(0 0 0 / 0.2);
    transition: transform 0.15s;
  }
  input[type='range']::-webkit-slider-thumb:hover {
    transform: scale(1.15);
  }
  input[type='range']::-moz-range-thumb {
    box-sizing: border-box;
    width: var(--thumb);
    height: var(--thumb);
    border-radius: 50%;
    background: var(--surface);
    border: 3px solid var(--you);
  }

  /* Inset by half a thumb so each mark lines up with the thumb's center at that stop. */
  .stops {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
    padding: 0 calc(var(--thumb) / 2 - 1px);
  }
  .stops span {
    width: 2px;
    height: 8px;
    background: var(--control);
  }
  .stops span.reached {
    background: var(--you);
  }
  .ends {
    margin-top: 2px;
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--muted);
  }

  /* --- stage --- */
  .stage {
    display: grid;
    gap: 12px;
  }
  .inputs {
    --gap: 12px;
    display: flex;
    gap: var(--gap);
    height: 384px;
    container-type: inline-size;
  }
  /* Sized with flex-basis, not flex-grow: grow would add the panels' padding on top and skew 80/20. */
  .flip {
    position: relative;
    flex: 0 0 calc((100% - var(--gap)) * 0.2);
    overflow: hidden;
    transition:
      flex-basis 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
      border-color 0.2s;
  }
  .flip.open {
    flex-basis: calc((100% - var(--gap)) * 0.8);
  }
  .flip:not(.open) {
    cursor: pointer;
  }
  .flip:not(.open):hover {
    border-color: var(--control);
  }
  /* Content keeps the open panel's width at all times, so the small side clips instead of
     re-wrapping. 26px = the panel's padding and border. */
  .flip .stack {
    width: calc((100cqw - var(--gap)) * 0.8 - 26px);
  }
  .flip:not(.open) .stack {
    /* Fade across what's actually visible: the small panel's width, less its padding and border. */
    --visible: calc((100cqw - var(--gap)) * 0.2 - 13px);
    mask-image: linear-gradient(to right, #000 calc(var(--visible) * 0.45), transparent var(--visible));
  }
  .flip h2 {
    white-space: nowrap;
  }
  .flip:not(.open) .hint {
    display: none;
  }
  .flip-toggle {
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    letter-spacing: inherit;
    text-transform: inherit;
    color: inherit;
    cursor: default;
  }
  /* The small side's button stretches over the whole panel, so clicking anywhere on it flips. */
  .flip:not(.open) .flip-toggle {
    cursor: pointer;
  }
  .flip:not(.open) .flip-toggle::after {
    content: '';
    position: absolute;
    inset: 0;
  }
  .flip:not(.open) .flip-toggle:focus-visible {
    outline: none;
  }
  .flip:not(.open) .flip-toggle:focus-visible::after {
    outline: 2px solid var(--text);
    outline-offset: -2px;
  }
  .show {
    position: absolute;
    bottom: 12px;
    left: 50%;
    transform: translateX(-50%);
    padding: 3px 8px;
    font-size: 12px;
    white-space: nowrap;
    color: #fff;
    background: var(--text);
    pointer-events: none;
  }
  /* Fixed height fits the tallest form (Goal) so the layout doesn't shift between levels. */
  .result-body {
    display: grid;
    height: 270px;
  }
  .panel {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
    min-height: 0;
    padding: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .stack {
    display: grid;
    /* minmax(0, …) stops long code lines from widening the cell; the <pre> scrolls instead. */
    grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  }
  .panel > .stack:first-of-type {
    flex: 1;
    min-height: 0;
  }
  .layer {
    grid-area: 1 / 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  .prompt-text {
    flex: 1;
    min-height: 0;
    overflow: auto;
    font-size: 13px;
    line-height: 1.45;
  }
  .prompt-text p {
    margin: 0 0 6px;
  }
  /* Hanging indent: wrapped lines align with the text after the bullet. */
  .prompt-text .bullet {
    padding-left: 10px;
    text-indent: -10px;
  }
  .code {
    flex: 1;
    min-height: 0;
    overflow: auto;
    background: #1d1f21;
    color: #ccc;
  }
  .code-inner {
    --line: 17px;
    position: relative;
    width: max-content;
    min-width: 100%;
    padding: 10px;
  }
  .code-inner pre {
    position: relative;
    margin: 0;
  }
  .code-inner pre,
  .code-inner code {
    font-size: 11px;
    line-height: var(--line);
  }
  /* Fixed line height keeps each tint lined up with its line of code. */
  .tints {
    position: absolute;
    top: 10px;
    left: 0;
    right: 0;
  }
  .tints span {
    display: block;
    height: var(--line);
  }
  /* Tint strengths keep every syntax color at 4.5:1 or better. The solid and dotted bars keep the
     two apart without relying on color. */
  .tints .you {
    background: rgb(253 77 87 / 0.18);
    border-left: 3px solid var(--you);
  }
  .tints .ai {
    background: rgb(50 149 189 / 0.16);
    border-left: 3px dotted var(--ai);
  }
  .key {
    display: flex;
    align-items: center;
    gap: 5px;
  }
  .swatch {
    width: 9px;
    height: 9px;
    border-left: 3px solid;
  }
  .swatch.you {
    background: rgb(253 77 87 / 0.35);
    border-color: var(--you);
  }
  .swatch.ai {
    margin-left: 8px;
    background: rgb(50 149 189 / 0.35);
    border-left: 3px dotted var(--ai);
  }

  .canvas {
    padding: 8px;
    background: repeating-conic-gradient(var(--checker) 0 25%, transparent 0 50%) 0 0 / 14px 14px;
  }
  /* Fixed so the embed's height doesn't change between levels; scrolls on narrow screens. */
  .gaps {
    height: 372px;
  }
  .gaps .stack {
    flex: 1;
    min-height: 0;
  }
  .gaps ul {
    display: block;
    margin: 0;
    padding: 0 0 0 16px;
    overflow: auto;
    font-size: 13px;
    line-height: 1.4;
  }
  .gaps li {
    margin-bottom: 4px;
  }
  .forced {
    margin-left: 2px;
    padding: 0 5px;
    font-size: 11px;
    white-space: nowrap;
    color: var(--muted);
    border: 1px solid var(--control);
  }
  .gaps-note {
    margin: 0;
    font-size: 11px;
    color: var(--muted);
  }
  iframe {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
  }
  .reset {
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    letter-spacing: 0;
    text-transform: none;
    color: var(--muted);
    text-decoration: underline;
    cursor: pointer;
  }

  @media (max-width: 560px) {
    /* Same flip, stacked: the small side becomes a short strip instead of a narrow column. */
    .inputs {
      flex-direction: column;
      height: 320px;
    }
    .flip .stack {
      width: auto;
    }
    .flip:not(.open) .stack {
      mask-image: linear-gradient(to bottom, #000 10%, transparent 90%);
    }
    /* The form is taller on phones: its rules stack. */
    .result-body {
      height: 330px;
    }
  }
</style>
