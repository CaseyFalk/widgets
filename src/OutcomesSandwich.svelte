<script lang="ts">
  // The outcomes widget, about sandwiches: each arrow from "Make a sandwich" lands on one of the sandwiches the
  // sandwich widget shows, and the outcome no arrow reaches is the one the exhaustive prompt describes.
  import Outcomes from './Outcomes.svelte'
  import Sandwich from './Sandwich.svelte'
  import { lunchbox, sandwiches } from './sandwiches'

  /** single: the other telling, as outcomeSingle.ts is to outcomes.ts. One arrow, kept on course by what the asker
   *  goes on to say, lands on the one sandwich that was wanted. */
  let { single = false }: { single?: boolean } = $props()
  const steps = ['White bread sounds good...', "Creamy peanut butter, I don't like crunchy...", "Out of strawberry jelly, I'll use grape...", 'Cut into triangles...']

  const shown = $derived(single ? [lunchbox] : [...sandwiches, lunchbox])
  // A card's bullets: what was decided about each layer, the first thing about each before the second about any,
  // and no more than six. The wanted sandwich's are what was asked for, from the exhaustive prompt.
  const details = (layers: (typeof lunchbox)['layers']) =>
    [0, 1, 2].flatMap((nth) => layers.flatMap((layer) => (layer.decisions[nth] ? [`${layer.name}: ${layer.decisions[nth]}`] : []))).slice(0, 6)
  const wanted = ['Soft white bread, untoasted, crusts left on', 'Creamy peanut butter, two level tablespoons', 'Concord grape jelly, not jam, above the peanut butter', 'Cut corner to corner into two triangles']
  const plans = $derived(shown.map(({ name, layers }, i) => (i < shown.length - 1 ? { title: name, decisions: details(layers) } : { title: 'Desired sandwich', decisions: wanted })))
</script>

<!-- The single telling's outcome is where outcomeSingle.ts puts its own: in the middle of the blob, under its heading. -->
<Outcomes prompt="Make a sandwich" heading="Domain of possible sandwiches" {plans} {...single ? { ring: true, steps, outcomes: [[0.72, 0.5, 1, 0]] } : { hint: 1 }}>
  {#snippet picture(i: number)}
    <Sandwich still prompt="" sandwiches={[shown[i]]} />
  {/snippet}
</Outcomes>
