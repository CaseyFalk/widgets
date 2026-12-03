import { mount } from 'svelte'
import './app.css'
import Sandwich from './Sandwich.svelte'
import { lunchbox } from './sandwiches'

// The sandwich widget at the far end: a prompt that settles everything, far too long to read, and so only one
// sandwich that fits it. Each layer's decisions are now things the prompt said, not things left to the maker.
export default mount(Sandwich, {
  target: document.getElementById('app')!,
  props: {
    shrink: true,
    prompt:
      'Make a lunchbox-style PB&J using exactly two slices of pre-sliced, soft, enriched white sandwich bread taken from the middle of the loaf (never the heels), untoasted, at room temperature, with the crusts left on. Lay both slices flat on a clean cutting board with the sides that faced each other in the bag facing up, so that the sandwich closes the way the loaf did. On the left-hand slice, spread two level tablespoons (32 grams) of creamy, sweetened, shelf-stable peanut butter, the kind that does not need stirring, using a butter knife, in an even layer that stops three millimetres short of the crust on every side. Wipe the knife clean. On the right-hand slice, spread one level tablespoon (20 grams) of Concord grape jelly, jelly and not jam or preserves, with no pieces of fruit in it, in an even layer that stops a full centimetre short of the crust so that none of it squeezes out when the sandwich is pressed. Close the sandwich by turning the peanut butter slice over onto the jelly slice, then turn the whole sandwich over so that the jelly sits above the peanut butter. Press down once, gently, with a flat palm. Cut the sandwich once, on the diagonal, from one corner to the opposite corner, into two equal triangles, using a serrated knife and a sawing motion and without pressing down. Do not cut it straight across. Do not remove the crusts. Do not add butter, honey, banana, salt, or anything else. Place the two halves side by side, cut faces together, in a sandwich bag, press the air out, seal it, and put it in the lunchbox on top of everything else, where nothing can squash it.',
    sandwiches: [lunchbox],
  },
})
