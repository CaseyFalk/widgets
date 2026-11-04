// Run: npm run check:snippets. Every line of a snippet needs an owner, except blanks and closing syntax.
import { readdirSync, readFileSync } from 'node:fs'

const dir = new URL('../snippets/', import.meta.url)
const NO_DECISION = /^\s*(\}|\};|\}\);|\}\)|\);|\)|\];|\)\)\}|\/>|>|<\/\w+>|return \()?$/
const bad = []
for (const file of readdirSync(dir)) {
  const lines = readFileSync(new URL(file, dir), 'utf8').trimEnd().split('\n')
  let you = 0, ai = 0
  lines.forEach((line, i) => {
    const m = line.match(/\s\/\/@([ya])$/)
    if (m) (m[1] === 'y' ? you++ : ai++)
    else if (!NO_DECISION.test(line)) bad.push(`${file}:${i + 1}: ${line.trim()}`)
  })
  console.log(`${file.padEnd(15)} you ${String(you).padStart(2)}  ai ${String(ai).padStart(2)}`)
}
if (bad.length) {
  console.error(`\nLines with no owner:\n${bad.join('\n')}`)
  process.exit(1)
}
