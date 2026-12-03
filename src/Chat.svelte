<script lang="ts">
  import type { Snippet } from 'svelte'

  type Turn = {
    side: 'left' | 'right'
    speaker: string
    /** 'chef' is Claude wearing a chef's hat. */
    icon?: 'person' | 'claude' | 'chef'
    text?: string
    /** Custom content that fills whatever height is left over, in place of `text`. */
    body?: Snippet
  }

  let { turns }: { turns: Turn[] } = $props()
</script>

<main class:fills={turns.some((turn) => turn.body)}>
  {#each turns as turn}
    <div class="turn {turn.side}" class:fill={turn.body}>
      <div class="figure" aria-hidden="true">
        {#if turn.icon === 'claude' || turn.icon === 'chef'}
          <svg class="mascot" viewBox="0 0 22 15" shape-rendering="crispEdges">
            <path fill="#d97757" d="M3 0h16v4h3v3h-3v4h-1v4h-2v-4h-1v4h-2v-4h-4v4h-2v-4h-1v4h-2v-4h-1v-4h-3v-3h3z" />
            <path fill="#1a1917" d="M6 3h2v3h-2zM14 3h2v3h-2z" />
            {#if turn.icon === 'chef'}
              <!-- A chef's hat in the same blocky style, sitting on its head: a puffed top over a band. -->
              <path fill="#fff" d="M8 -5h6v1h2v2h-2v2h-6v-2h-2v-2h2z" />
              <path fill="#c4c4c8" d="M8 -2h6v.5h-6z" />
            {/if}
          </svg>
        {:else}
          <!-- A head and shoulders, with the circle cropping the bottom of the shoulders. -->
          <svg class="silhouette" viewBox="0 0 52 52">
            <circle fill="#a9a9ab" cx="26" cy="19.5" r="8.5" />
            <ellipse fill="#a9a9ab" cx="26" cy="44.5" rx="17" ry="14" />
          </svg>
        {/if}
      </div>
      {#if turn.body}
        <div class="bubble">{@render turn.body()}</div>
      {:else}
        <p class="bubble"><span class="speaker">{turn.speaker}: </span>{turn.text}</p>
      {/if}
    </div>
  {/each}
</main>

<style>
  /* AO design system tokens. DIN OT is licensed, so Barlow stands in where it isn't available. */
  main {
    --background: #f9f9f9;
    --card: #ffffff;
    --foreground: #4c4845;
    --heading: #2d2d2d;
    --border: #e5e5e5;
    --left-bubble: #0a6ee0; /* 4.9:1 with white text */
    --right-bubble: #e9e9eb;
    --avatar: #d4d4d6;

    display: flex;
    flex-direction: column;
    gap: 12px;
    min-height: 100dvh;
    padding: 16px;
    font-family: 'DIN OT', 'din-ot', 'Barlow', system-ui, sans-serif;
    color: var(--foreground);
  }
  /* Fills whatever height the embed is given, and the turn with custom content takes up the slack. */
  main.fills {
    height: 100dvh;
    min-height: 560px;
  }

  /* One row per message, with the speaker's icon beside the bottom of the bubble. */
  .turn {
    flex: none;
    display: flex;
    align-items: flex-end;
    gap: 10px;
    min-width: 0;
    min-height: 0;
  }
  .turn.right {
    flex-direction: row-reverse;
  }
  .turn.fill {
    flex: 1;
  }

  /* --- text message bubbles, which depart from the design system's sharp corners on purpose --- */
  .bubble {
    position: relative;
    min-width: 0;
    /* Half the icon's height, which lines the tail at the bubble's bottom edge up with the icon's center. */
    margin: 0 0 26px;
    border-radius: 18px;
    background: var(--bubble);
  }
  .left {
    --bubble: var(--left-bubble);
  }
  .right {
    --bubble: var(--right-bubble);
  }
  /* The curved tail: a bubble-colored block with a page-colored block carving out its outer edge. */
  .bubble::before,
  .bubble::after {
    content: '';
    position: absolute;
    bottom: 0;
    height: 25px;
  }
  .bubble::before {
    width: 20px;
    background: var(--bubble);
  }
  .bubble::after {
    width: 10px;
    background: #fff; /* cuts the tail to shape, so it has to be the colour of the page behind the widget */
  }
  .left .bubble::before {
    left: -7px;
    border-bottom-right-radius: 16px 14px;
  }
  .left .bubble::after {
    left: -10px;
    border-bottom-right-radius: 10px;
  }
  .right .bubble::before {
    right: -7px;
    border-bottom-left-radius: 16px 14px;
  }
  .right .bubble::after {
    right: -10px;
    border-bottom-left-radius: 10px;
  }
  p.bubble {
    max-width: 85%;
    padding: 10px 14px;
    font-size: 16px;
    line-height: 22px;
    color: #fff;
  }
  .right p.bubble {
    color: var(--heading);
  }
  .speaker {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .fill .bubble {
    flex: 1;
    align-self: stretch;
    display: flex;
    min-height: 0;
    /* Keeps the scrollbar and clipped text clear of the rounded corners. */
    padding: 14px 8px 14px 0;
    border-radius: 20px;
  }

  /* --- speaker icons --- */
  .figure {
    position: relative;
    flex: none;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: var(--avatar);
    overflow: hidden;
  }
  .silhouette {
    display: block;
    width: 52px;
    height: 52px;
  }
  /* Slightly wider than the circle and set low, so the circle crops its arms and legs like the silhouette's shoulders. */
  .mascot {
    overflow: visible; /* the chef's hat sits above its box */
    position: absolute;
    top: 17px;
    left: -1.5px;
    width: 55px;
    height: 37.5px;
  }

  /* --- wide layout: custom content starts where the left-hand bubbles do --- */
  @media (min-width: 560px) {
    main {
      padding: 24px 16px;
    }
    .turn {
      gap: 14px;
    }
    .fill .bubble {
      margin-left: 66px;
    }
  }
</style>
