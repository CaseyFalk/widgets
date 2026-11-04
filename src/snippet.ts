export type LineOwner = 'you' | 'ai' | 'none'

/** Splits a snippet into its display code and each line's owner, from trailing //@y and //@a markers. */
export function parseSnippet(raw: string): { code: string; owners: LineOwner[] } {
  const lines = raw.trimEnd().split('\n')
  const owners: LineOwner[] = lines.map((line) => {
    const marker = line.match(/\s\/\/@([ya])$/)?.[1]
    return marker === 'y' ? 'you' : marker === 'a' ? 'ai' : 'none'
  })
  return { code: lines.map((line) => line.replace(/\s\/\/@[ya]$/, '')).join('\n'), owners }
}
