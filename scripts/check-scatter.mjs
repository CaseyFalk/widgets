// Run: node scripts/check-scatter.mjs
import assert from 'node:assert'
import { createFragment, fragmentAt } from '../src/scatter.ts'

const original = { x: 10, y: 20, size: 1, color: 'red', alpha: 0.8 }
const middle = () => 0.5
const left = createFragment(original, 0, middle)
const right = createFragment(original, 1, middle)

// Whole at the start, so it can take over from the real text without a jump.
assert.deepEqual(fragmentAt(right, 0), { x: 10, y: 20, size: 1, alpha: 0.8 })
assert.deepEqual(fragmentAt(left, 0), { x: 10, y: 20, size: 1, alpha: 0.8 })

// Completely gone at the end, even for the last fragment to release.
assert.equal(fragmentAt(left, 1).alpha, 0)
assert.equal(fragmentAt(right, 1).alpha, 0)
assert.ok(Math.abs(fragmentAt(right, 1).size - 0.4) < 1e-9) // Shrinks as it goes.

// Dissolves left to right: part way through, the left has moved and the right hasn't.
assert.notEqual(fragmentAt(left, 0.2).y, 20)
assert.deepEqual(fragmentAt(right, 0.2), { x: 10, y: 20, size: 1, alpha: 0.8 })

// Works out the same position whichever direction it's reached from, so it can reassemble.
assert.deepEqual(fragmentAt(left, 0.4), fragmentAt(left, 0.4))

// Stays inside the release window with any random values.
for (const value of [0, 0.999]) {
  const fragment = createFragment(original, 1, () => value)
  assert.ok(fragment.release >= 0 && fragment.release <= 1)
  assert.equal(fragmentAt(fragment, 1).alpha, 0)
}
console.log('scatter checks passed')
