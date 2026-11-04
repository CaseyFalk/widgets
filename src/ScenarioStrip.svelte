<script lang="ts">
  // Not currently rendered. To bring it back: <ScenarioStrip {level} /> at the bottom of <main> in App.svelte.
  import { fade } from 'svelte/transition'
  import { SCENARIOS, type Level, type ScenarioId } from './levels'

  let { level }: { level: Level } = $props()

  const WHO = { you: 'You decided', ai: 'AI decided', framework: 'Framework decided' }

  let scenario = $state<ScenarioId>('duplicate')

  const outcome = $derived(level.outcomes[scenario])
  const question = $derived(SCENARIOS.find((s) => s.id === scenario)!.question)
</script>

  <section class="scenarios">
    <h2>
      Behavior you can’t see
      <span class="legend">
        <span class="dot you"></span>You <span class="dot ai"></span>AI <span class="dot framework"></span>Framework
      </span>
    </h2>
    <div class="chips">
      {#each SCENARIOS as s}
        <button class="chip" aria-pressed={s.id === scenario} onclick={() => (scenario = s.id)}>
          <span class="dot {level.outcomes[s.id].who}"></span>{s.label}
        </button>
      {/each}
    </div>
    <div class="stack outcome-stack" aria-live="polite">
      {#key `${level.name}-${scenario}`}
        <p class="layer outcome" in:fade={{ duration: 200, delay: 100 }} out:fade={{ duration: 120 }}>
          <strong>{question}</strong>
          <span class="who {outcome.who}">{WHO[outcome.who]}</span>
          {outcome.text}
        </p>
      {/key}
    </div>
  </section>

<style>
  h2 {
    margin: 0;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .stack {
    display: grid;
    grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  }
  .layer {
    grid-area: 1 / 1;
    min-height: 0;
  }
  .scenarios {
    display: grid;
    gap: 8px;
    padding: 12px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .legend {
    float: right;
    display: flex;
    align-items: center;
    gap: 5px;
    font-weight: 400;
    letter-spacing: 0;
    text-transform: none;
  }
  .legend .dot:not(:first-child) {
    margin-left: 6px;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 9px;
    font: inherit;
    font-size: 12px;
    color: var(--text);
    background: var(--surface);
    border: 1px solid var(--line);
    cursor: pointer;
    transition:
      border-color 0.2s,
      background 0.2s,
      color 0.2s;
  }
  .chip:hover {
    border-color: var(--muted);
  }
  .chip[aria-pressed='true'] {
    color: #fff;
    background: var(--text);
    border-color: var(--text);
  }
  .you {
    --who: var(--you);
  }
  .ai {
    --who: var(--ai);
  }
  .framework {
    --who: var(--fw);
  }
  .dot {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--who);
    transition: background 0.3s;
  }
  /* Reserve two lines so the strip doesn't change height between outcomes. */
  .outcome-stack {
    font-size: 13px;
    min-height: 2.8em;
  }
  .outcome {
    display: block;
    margin: 0;
    line-height: 1.4;
  }
  .who {
    display: inline-block;
    margin: 0 4px 0 6px;
    padding: 0 6px;
    font-size: 10px;
    font-weight: 700;
    line-height: 17px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    vertical-align: 1px;
    color: #fff;
    background: var(--who);
  }
</style>
