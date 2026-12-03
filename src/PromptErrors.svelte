<script lang="ts">
  // A prompt as an IDE would see it: every word underlined as an error, with the complaint shown on hover.
  const words = [
    ['Implement', 'how?'],
    ['account', 'what is an account??'],
    ['creation', 'please elaborate???'],
  ]
</script>

<main>
  <p class="box">
    {#each words as [word, error], i}
      <!-- Focusable, so the complaint can be reached by keyboard and by tap as well as by hover. -->
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <span class="word" tabindex="0" aria-describedby="error-{i}"
        >{word}<span class="tip" id="error-{i}" role="tooltip">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" /><path d="M5.5 5.5l5 5m0-5l-5 5" /></svg>
          {error}
        </span></span
      >{' '}
    {/each}
  </p>
</main>

<style>
  /* A chat app's dark prompt box and an IDE's dark hover, so these colours are theirs and not the AO palette's. */
  main {
    --box: #30302e;
    --box-edge: #3f3e3b;
    --text: #f3f1ea;
    --error: #f14c4c;
    --hover: #252526;
    --hover-edge: #454545;

    min-height: 124px; /* the box, and room beneath it for a word's hover */
    padding: 24px;
    font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  }
  .box {
    margin: 0;
    padding: 18px 20px;
    border: 1px solid var(--box-edge);
    border-radius: 16px;
    background: var(--box);
    font-size: 18px;
    line-height: 26px;
    color: var(--text);
  }
  /* An IDE's error squiggle. Drawn as a small repeating picture of one wave, not the browser's own wavy underline:
     that is redrawn from scratch at every zoom level, so the waves shift about as the page is zoomed. A picture
     just scales. (The colour is --error; a picture can't read the variable.) */
  .word {
    position: relative;
    padding-bottom: 6px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 5'%3E%3Cpath d='M0 2.5Q2 0 4 2.5T8 2.5' fill='none' stroke='%23f14c4c' stroke-width='1.3'/%3E%3C/svg%3E")
      repeat-x left bottom / 9.6px 6px;
    cursor: default;
    outline: none;
  }
  /* An IDE's hover: a dark panel just under the word, with the error mark and the message in the editor's font. */
  .tip {
    position: absolute;
    top: calc(100% + 6px);
    left: 0;
    z-index: 1;
    display: flex;
    gap: 8px;
    align-items: center;
    padding: 6px 12px 6px 8px;
    border: 1px solid var(--hover-edge);
    border-radius: 4px;
    background: var(--hover);
    box-shadow: 0 2px 8px rgb(0 0 0 / 0.36);
    font: 13px/20px 'JetBrains Mono', ui-monospace, monospace;
    white-space: nowrap;
    color: #ccc;
    visibility: hidden;
  }
  .word:hover .tip,
  .word:focus .tip {
    visibility: visible;
  }
  .tip svg {
    flex: none;
    fill: none;
    stroke: var(--error);
    stroke-width: 1.2;
  }
</style>
