const MIN_THUMB = 24

/** Where a scroll thumb goes along its track. Null means there's nothing to scroll. */
export function thumbMetrics(viewport: number, content: number, offset: number) {
  if (content <= viewport + 1) return null
  const size = Math.max(MIN_THUMB, (viewport * viewport) / content)
  const travel = viewport - size
  const range = content - viewport
  return { size, position: (Math.min(offset, range) / range) * travel, scrollPerPixel: range / travel }
}
