<script lang="ts">
  import { fade } from 'svelte/transition'
  import Prism from './prism'
  import 'prismjs/components/prism-typescript'
  import 'prismjs/components/prism-jsx'
  import 'prismjs/components/prism-tsx'
  import 'prismjs/themes/prism-tomorrow.css'
  import { LEVELS } from './levels'
  import { parseSnippet } from './snippet'
  import ScrollArea from './ScrollArea.svelte'

  const CODE_SLIDE_MS = 300
  const LAST_STOP = LEVELS.length - 1
  const stopOf = (name: string) => LEVELS.findIndex((l) => l.name === name)
  const LAST_DEFINITION_STOP = stopOf('Exhaustive')
  const STOP_LABELS = [
    { text: '← Less definition', stop: 0 },
    { text: 'More definition →', stop: LAST_DEFINITION_STOP },
    { text: 'High outcome', stop: stopOf('High outcome') },
  ]

  const SCORES = [
    { key: 'overall', label: 'Overall', what: '' },
    { key: 'outcome', label: 'Outcome', what: ': what it does' },
    { key: 'method', label: 'Method', what: ': how it does it' },
  ] as const

  let index = $state(0)
  let codeOpen = $state(false)
  let codeSliding = $state(false)
  let slideTimer: ReturnType<typeof setTimeout>

  function toggleCode() {
    codeOpen = !codeOpen
    codeSliding = true
    clearTimeout(slideTimer)
    slideTimer = setTimeout(() => (codeSliding = false), CODE_SLIDE_MS)
  }
  let resets = $state(0)

  const level = $derived(LEVELS[index])
  const snippet = $derived(parseSnippet(level.code))
  const highlighted = $derived(Prism.highlight(snippet.code, Prism.languages.tsx, 'tsx'))
  const yourLines = $derived(snippet.owners.filter((o) => o === 'you').length)
  const aiLines = $derived(snippet.owners.filter((o) => o === 'ai').length)
  const words = $derived(level.prompt.trim().split(/\s+/).length)
</script>

<main>
  <section
    class="control"
    style="--fill: var({level.experiment ? '--ai' : '--you'}); --definition: {LAST_DEFINITION_STOP / LAST_STOP}"
  >
    <input
      type="range"
      min="0"
      max={LEVELS.length - 1}
      step="1"
      bind:value={index}
      aria-label="Level of definition"
      aria-valuetext={level.name}
      style="--p: {index / (LEVELS.length - 1)}"
    />
    <div class="stops" aria-hidden="true">
      {#each LEVELS as l, i (l.name)}
        <span class:reached={i <= index}></span>
      {/each}
    </div>
    <div class="stop-labels">
      {#each STOP_LABELS as label (label.text)}
        <span class:first={label.stop === 0} style="--at: {label.stop / LAST_STOP}">{label.text}</span>
      {/each}
    </div>
  </section>

  <section class="panel coverage">
    <h2>Decision coverage</h2>
    <div class="scores">
      {#each SCORES as score (score.key)}
        {@const { prompt, code } = level.coverage[score.key]}
        {@const percent = Math.round((prompt / code) * 100)}
        <div>
          <div class="score-label">{score.label}<span class="score-what">{score.what}</span></div>
          <div class="score-percent">{percent}%</div>
          <div class="score-bar" aria-hidden="true"><span style="width: {percent}%"></span></div>
        </div>
      {/each}
    </div>
  </section>

  <section class="stage">
    <div class="panel inputs" class:code-open={codeOpen} class:code-resting={!codeOpen && !codeSliding}>
      <div class="inputs-header">
        <h2>Your prompt <span class="hint">{words} words</span></h2>
        {#if codeOpen && yourLines + aiLines > 0}
          <span class="hint key">
            <span class="swatch you"></span>From your prompt: {yourLines}
            <span class="swatch ai"></span>AI’s decisions: {aiLines}
          </span>
        {/if}
        <button class="toggle-code" aria-expanded={codeOpen} aria-controls="ai-code" onclick={toggleCode}>
          {codeOpen ? 'Hide code' : 'Show code'}
          <span aria-hidden="true">{codeOpen ? '→' : '←'}</span>
        </button>
      </div>
      <div class="inputs-body">
        <!-- Old and new content share one grid cell so they cross-fade in place. -->
        <div class="stack prompt-column">
          {#key index}
            <div class="layer" in:fade={{ duration: 200, delay: 100 }} out:fade={{ duration: 120 }}>
              <ScrollArea label="Your prompt">
                <div class="prompt-text">
                  {#each level.prompt.split('\n') as line}
                    <p class:bullet={line.startsWith('•')}>{line}</p>
                  {/each}
                </div>
              </ScrollArea>
            </div>
          {/key}
        </div>
        <div class="code-column" id="ai-code" inert={!codeOpen}>
          <div class="stack code-slide">
            {#key index}
              <div class="layer" in:fade={{ duration: 200, delay: 100 }} out:fade={{ duration: 120 }}>
                <div class="code">
                  <ScrollArea label="The AI’s code">
                    <!-- Tints sit behind the code: Prism tokens can span lines, so its HTML can't be split per line. -->
                    <div class="code-inner">
                      <div class="tints" aria-hidden="true">
                        {#each snippet.owners as owner}<span class={owner}></span>{/each}
                      </div>
                      <pre><code>{@html highlighted}</code></pre>
                    </div>
                  </ScrollArea>
                </div>
              </div>
            {/key}
          </div>
        </div>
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
        <div class="layer" in:fade={{ duration: 200, delay: 100 }} out:fade={{ duration: 120 }}>
          <ScrollArea label="Gaps the AI filled">
            <ul>
              {#each level.gaps as gap (gap.label)}
                <li>
                  <strong>{gap.label}:</strong>
                  {gap.fill}
                  {#if gap.forcedBy}<span class="forced">{gap.forcedBy}</span>{/if}
                </li>
              {/each}
            </ul>
          </ScrollArea>
        </div>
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
  /* Inset so the last stop's label can sit centered under it without leaving the panel. */
  .control {
    --thumb: 20px;
    --inset: 22px;
  }
  input[type='range'] {
    display: block;
    width: calc(100% - 2 * var(--inset));
    margin: 7px var(--inset) 0;
    appearance: none;
    height: 6px;
    border-radius: 999px;
    --stop: calc(var(--thumb) / 2 + (100% - var(--thumb)) * var(--p));
    /* The experiment after the definition scale sits on a darker gray section of the track. */
    --definition-end: calc(var(--thumb) / 2 + (100% - var(--thumb)) * var(--definition));
    background: linear-gradient(
      to right,
      var(--fill) var(--stop),
      var(--surface) var(--stop) var(--definition-end),
      #d4d4d4 var(--definition-end)
    );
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
    border: 3px solid var(--fill);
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
    border: 3px solid var(--fill);
  }

  /* Inset by half a thumb so each mark lines up with the thumb's center at that stop. */
  .stops {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
    padding: 0 calc(var(--inset) + var(--thumb) / 2 - 1px);
  }
  .stops span {
    width: 2px;
    height: 8px;
    background: var(--control);
  }
  .stops span.reached {
    background: var(--fill);
  }
  .stop-labels {
    position: relative;
    height: 15px;
    margin-top: 2px;
    font-size: 11px;
    line-height: 15px;
    color: var(--muted);
  }
  /* Centered under its stop, using the same positions as the slider's thumb. */
  .stop-labels span {
    position: absolute;
    left: calc(var(--inset) + var(--thumb) / 2 + (100% - 2 * var(--inset) - var(--thumb)) * var(--at));
    transform: translateX(-50%);
    white-space: nowrap;
  }
  .stop-labels span.first {
    left: 0;
    transform: none;
  }

  /* --- stage --- */
  .stage {
    display: grid;
    gap: 12px;
  }
  .inputs {
    height: 300px;
  }
  .inputs-header {
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }
  .inputs-header h2 {
    display: flex;
    flex: 1;
    gap: 8px;
    white-space: nowrap;
  }
  .inputs-header .hint {
    float: none;
  }
  /* AO button: sharp corners, bold uppercase label, swipe-fill hover. */
  /* The negative margins stop the button making this header taller than the other panels' headers. */
  .toggle-code {
    flex: none;
    margin: -6px 0;
    padding: 6px 12px;
    font: inherit;
    font-size: 12px;
    font-weight: 700;
    line-height: 16px;
    letter-spacing: 0.01em;
    text-transform: uppercase;
    color: #fff;
    background: linear-gradient(to right, #4c4845 50%, #2d2d2d 50%) right / 200% 100%;
    border: 0;
    border-radius: 0;
    cursor: pointer;
    transition: background-position 200ms;
  }
  .toggle-code:hover {
    background-position: left;
  }
  .toggle-code:focus-visible {
    outline: 2px solid #fd4d57;
    outline-offset: 2px;
  }
  .inputs-body {
    position: relative;
    flex: 1;
    min-height: 0;
    display: flex;
    container-type: inline-size;
  }
  /* The prompt takes whatever the code doesn't, so its text re-wraps as the code slides out. */
  .prompt-column {
    flex: 1 1 0;
    min-width: 0;
  }
  .code-column {
    flex: 0 0 0;
    overflow: hidden;
    transition: flex-basis 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .code-open .code-column {
    flex-basis: 75%;
  }
  /* Keeps its open width while sliding, so the code is revealed instead of re-wrapped. */
  .code-slide {
    width: calc(75cqw - 12px);
    height: 100%;
    margin-left: 12px;
    will-change: transform;
  }
  /* While closed, the code stays at full size but almost fully transparent, instead of clipped to nothing.
     Browsers skip drawing clipped content, so this has it already drawn when the slide starts. */
  .code-resting .code-column {
    overflow: visible;
  }
  .code-resting .code-slide {
    position: absolute;
    top: 0;
    right: 0;
    margin: 0;
    opacity: 0.001;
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

  /* The right padding keeps text clear of the scroll indicator. */
  .prompt-text {
    padding-right: 10px;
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
    display: flex;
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
  .coverage {
    height: 102px;
  }
  .scores {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
  .score-label {
    font-size: 12px;
    font-weight: 700;
    line-height: 15px;
  }
  .score-what {
    font-weight: 400;
  }
  .score-percent {
    font-size: 20px;
    font-weight: 700;
    line-height: 24px;
  }
  .score-bar {
    height: 6px;
    margin: 2px 0 4px;
    background: var(--surface);
    box-shadow: inset 0 0 0 1px var(--control);
  }
  .score-bar span {
    display: block;
    height: 100%;
    background: var(--you);
    transition: width 0.3s;
  }
  /* Fixed so the embed's height doesn't change between levels; scrolls on narrow screens. */
  .gaps {
    height: 393px;
  }
  .gaps .stack {
    flex: 1;
    min-height: 0;
  }
  .gaps ul {
    display: block;
    margin: 0;
    padding: 0 10px 0 16px;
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
    /* Too narrow for one line per stop. */
    .stop-labels {
      height: 26px;
      font-size: 10px;
      line-height: 13px;
    }
    .stop-labels span {
      width: 44px;
      text-align: center;
      white-space: normal;
    }
    .stop-labels span.first {
      width: 56px;
      text-align: left;
    }
    .score-what {
      display: none;
    }
    /* 25% of a phone is too narrow to read, so the code slides out below the prompt instead. */
    .inputs-body {
      flex-direction: column;
    }
    .code-open .code-column {
      flex-basis: 65%;
    }
    .code-slide {
      width: auto;
      height: calc(100% - 8px);
      margin: 8px 0 0;
    }
    .code-resting .code-slide {
      left: 0;
      height: 100%;
    }
    /* The form is taller on phones: its rules stack. */
    .result-body {
      height: 330px;
    }
  }
</style>
