import './app.css'
import Table from './Table.svelte'
import { start } from './start'

export default start(Table, {
  columns: ['Ingredient', 'Definition'],
  // Placeholder definitions, to be replaced.
  rows: [
    ['White bread', 'White sandwich bread: a soft, yeast-leavened loaf of wheat bread flour, whole milk, butter, sugar and salt, with no whole grains or seeds. Baked in a 9×5-inch tin to a thin golden crust and a fine, even, white crumb. Fully cooled, sliced 1/2 inch thick, untoasted, crusts on.'],
    ['Peanut butter', 'Natural salted peanut butter: exactly two ingredients, dry-roasted skinless peanuts and fine sea salt at just under 1% by weight. Ground completely smooth and pourable at room temperature. No sugar, added oil or stabilizer, so the oil separates and must be stirred back in before use.'],
    ['Jelly', 'Concord grape jelly: a clear, deep-purple gel of strained Concord grape juice, sugar (about three parts to four of juice) and a little lemon juice, cooked to 220°F. Set firm enough to hold its shape on a spoon, soft enough to spread. No skins, seeds, pulp or added pectin.'],
  ],
})
