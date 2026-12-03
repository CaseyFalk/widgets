<script lang="ts">
  // Claude's mascot peering round a brick wall. Only the wall is there to begin with; the first time the whole
  // widget is on screen the mascot leans out from behind it, and stops once both its eyes are showing.
  let main: HTMLElement
  let out = $state(false)
  const WHOLE = 0.99 // all of it showing, give or take the fraction of a pixel that browsers can leave an exact 1 short by
  $effect(() => {
    const seen = new IntersectionObserver(([entry]) => entry.intersectionRatio >= WHOLE && ((out = true), seen.disconnect()), { threshold: WHOLE })
    seen.observe(main)
    return () => seen.disconnect()
  })
</script>

<main bind:this={main}>
  <svg viewBox="0 0 700 220" role="img" aria-label="Claude's mascot peering out from behind a brick wall">
    <defs>
      <!-- Two courses of bricks, the second offset by half a brick, with the mortar showing between them. -->
      <pattern id="bricks" width="56" height="40" patternUnits="userSpaceOnUse">
        <rect width="56" height="40" fill="#e3d5c5" />
        <path fill="#b4543e" d="M0 0h52v16h-52zM-28 20h52v16h-52zM28 20h52v16h-52z" />
        <path fill="#9f4634" d="M0 13h52v3h-52zM-28 33h52v3h-52zM28 33h52v3h-52z" />
      </pattern>
    </defs>
    <!-- The mascot is drawn where it ends up, far enough past the wall's edge to show both eyes, and starts pushed back behind the wall.
         It is the same blocky figure as in the conversation widgets, eight times the size. -->
    <g class="mascot" class:out shape-rendering="crispEdges">
      <g transform="translate(288 62) scale(8)">
        <path fill="#d97757" d="M3 0h16v4h3v3h-3v4h-1v4h-2v-4h-1v4h-2v-4h-4v4h-2v-4h-1v4h-2v-4h-1v-4h-3v-3h3z" />
        <path fill="#1a1917" d="M6 3h2v3h-2zM14 3h2v3h-2z" />
      </g>
    </g>
    <!-- Drawn after the mascot, so it hides whatever is behind it. -->
    <rect width="350" height="220" fill="url(#bricks)" shape-rendering="crispEdges" />
    <rect x="346" width="4" height="220" fill="#9f4634" />
  </svg>
</main>

<style>
  svg {
    display: block;
    width: 100%;
  }
  /* Behind the wall, upright; then out to where it is drawn, tipped over towards the open side, as if leaning
     round the corner. It turns about the foot of the wall's edge (350, 182 in the drawing).
     Played as an animation with both ends spelled out, not as a transition between the two states: a transition
     sets off from wherever the mascot happens to be drawn at that moment, so if that is ever not behind the wall
     (its styles arriving late, say) it starts out in the open and only tips over. This always starts behind the
     wall. Both ends are the same two steps, a shift and a turn, so every browser moves between them the same way. */
  .mascot {
    transform-origin: 350px 182px;
    transform: translateX(-190px);
  }
  .mascot.out {
    transform: rotate(14deg);
    animation: lean 3s cubic-bezier(0.3, 0, 0.5, 1); /* slow and steady: it creeps out */
  }
  @keyframes lean {
    from {
      transform: translateX(-190px) rotate(0deg);
    }
    to {
      transform: translateX(0) rotate(14deg);
    }
  }
  /* Already out, for a reader who has asked for less motion. */
  @media (prefers-reduced-motion: reduce) {
    .mascot {
      transform: rotate(14deg);
    }
  }
</style>
