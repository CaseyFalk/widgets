// Run: node scripts/check-scroll-thumb.mjs
import assert from 'node:assert'
import { thumbMetrics } from '../src/scrollThumb.ts'

assert.equal(thumbMetrics(100, 100, 0), null) // Nothing to scroll
assert.equal(thumbMetrics(100, 100.5, 0), null) // Rounding isn't scrolling
assert.deepEqual(thumbMetrics(100, 200, 0), { size: 50, position: 0, scrollPerPixel: 2 })
assert.equal(thumbMetrics(100, 200, 100).position, 50) // Thumb ends flush with the track
assert.equal(thumbMetrics(100, 10000, 0).size, 24) // Stays big enough to see and grab
assert.equal(thumbMetrics(100, 200, 500).position, 50) // Overscroll stays on the track
console.log('scroll thumb checks passed')
