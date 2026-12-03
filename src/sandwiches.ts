import type { ComponentProps } from 'svelte'
import type Sandwich from './Sandwich.svelte'

type Sandwiches = ComponentProps<typeof Sandwich>['sandwiches']

// The sandwiches that more than one widget shows.
// Five sandwiches that all satisfy the prompt, layers listed from the top down. Each layer's decisions are
// things the prompt never said and whoever made the sandwich had to settle. Layers with the same name are
// listed and pointed at as one: the bread's decisions are all on its first slice.
export const sandwiches: Sandwiches = [
  {
    name: 'Toast sandwich',
    cut: 'straight',
    layers: [
      { name: 'Bread', shape: 'slice', tone: 'bread', decisions: ['White bread', 'Cut into rectangles'] },
      { name: 'Butter', shape: 'spread', tone: 'butter', decisions: ['Salted'] },
      { name: 'Toast', shape: 'slice', tone: 'toast', decisions: ['Toasted white bread'] },
      { name: 'Bread', shape: 'slice', tone: 'bread', decisions: [] },
    ],
  },
  {
    name: 'Club',
    toothpick: true,
    layers: [
      { name: 'Bread', shape: 'slice', tone: 'toast', decisions: ['Brioche', 'Three slices, a double decker!', 'Held together with a (branded) cocktail stick'] },
      { name: 'Mayonnaise', shape: 'spread', tone: 'mayo', decisions: ["Not actually mayo, it's Marvel Whisk!"] },
      { name: 'Lettuce', shape: 'lettuce', tone: 'lettuce', decisions: ['Iceberg', 'Whole, individual leaves'] },
      { name: 'Tomato', shape: 'tomato', tone: 'tomato', decisions: ['Beefsteak', 'Salted + peppered'] },
      { name: 'Bacon', shape: 'bacon', tone: 'bacon', decisions: ['Thin cuts', 'Extra crispy with the fat rendered out'] },
      { name: 'Bread', shape: 'slice', tone: 'toast', decisions: [] },
      { name: 'Cheese', shape: 'cheese', tone: 'swiss', decisions: ['Swiss (Emmentaler)', 'Unmelted'] },
      { name: 'Turkey', shape: 'folds', tone: 'turkey', decisions: ['Black forest smoked', 'Sliced extra thin and folded'] },
      { name: 'Bread', shape: 'slice', tone: 'toast', decisions: [] },
    ],
  },
  {
    name: 'Grilled cheese',
    cut: 'diagonal',
    layers: [
      { name: 'Bread', shape: 'slice', tone: 'toast', decisions: ['Thick-cut pre-sliced white bread', 'Lightly golden', 'Cut into triangles'] },
      { name: 'Cheese', shape: 'melted', tone: 'cheddar', decisions: ['Aged cheddar', "Not as melty and goopy as you'd prefer"] },
      { name: 'Bread', shape: 'slice', tone: 'toast', decisions: [] },
    ],
  },
  {
    name: 'Bánh mì',
    stretch: [1.45, 0.6],
    turned: true,
    layers: [
      { name: 'Baguette', shape: 'loaf-top', tone: 'baguette', decisions: ['A short Vietnamese-style baguette', 'Warmed in the oven'] },
      { name: 'Cilantro', shape: 'coriander', tone: 'herb', decisions: ['Whole sprigs, stalks and all', 'Possibly soap-flavored'] },
      { name: 'Chilli', shape: 'chilli', tone: 'chilli', decisions: ['Fresh birds-eye chilli', 'Sliced into little wheels'] },
      { name: 'Cucumber', shape: 'cucumber', tone: 'cucumber', decisions: ['Cut on a slant into ovals', 'Skin left on'] },
      { name: 'Pickled carrot and daikon', shape: 'pickles', tone: 'carrot', decisions: ['Cut into matchsticks', 'Quick-pickled in rice vinegar and sugar'] },
      { name: 'Pork', shape: 'folds', tone: 'pork', decisions: ['Grilled, with lemongrass', 'Sliced thin'] },
      { name: 'Mayonnaise', shape: 'spread', tone: 'mayo', decisions: ['Homemade'] },
      { name: 'Pâté', shape: 'spread', tone: 'pate', decisions: ['Pork liver pâté'] },
      { name: 'Baguette', shape: 'loaf-bottom', tone: 'baguette', decisions: [] },
    ],
  },
  {
    name: 'Olive burger',
    layers: [
      { name: 'Bun', shape: 'bun-top', tone: 'bun', decisions: ['A sesame-seed bun', 'Toasted on the cut side'] },
      { name: 'Olive sauce', shape: 'olive-sauce', tone: 'mayo', decisions: ['Chopped green olives mixed with mayonnaise', 'A generous splash of the olive brine'] },
      { name: 'Cheese', shape: 'melted', tone: 'swiss', decisions: ['Swiss (Appenzeller)', 'Melted'] },
      { name: 'Patty', shape: 'patty', tone: 'beef', decisions: ['Quarter pound of beef', 'Mixed with chopped onions and garlic'] },
      { name: 'Bun', shape: 'bun-bottom', tone: 'bun', decisions: [] },
    ],
  },
]

// The one sandwich that the exhaustive prompt describes.
export const lunchbox: Sandwiches[number] = {
  name: 'Lunchbox PB&J',
  cut: 'diagonal',
  layers: [
    { name: 'Bread', shape: 'slice', tone: 'bread', decisions: [] },
    { name: 'Jelly', shape: 'spread', tone: 'jam', decisions: [] },
    { name: 'Peanut butter', shape: 'spread', tone: 'peanut', decisions: [] },
    { name: 'Bread', shape: 'slice', tone: 'bread', decisions: [] },
  ],
}
