/**
 * Calls `go` when the widget should start playing: once its top has come up to the middle of the reader's screen.
 *
 * A widget in a frame on another site can't tell where on the screen it is, only how much of it shows. So the page
 * embedding it says when (see HOST in editor.html): the widget tells that page it is ready, and the page answers at
 * once that it is there, and later that it is time. A page that doesn't answer, or no page at all, leaves the widget
 * to start once all of it shows, which is all it can tell by itself.
 */
const WHOLE = 0.99 // all of it showing, give or take the fraction of a pixel that browsers can leave an exact 1 short by

export function whenToPlay(el: Element, go: () => void) {
  let seen: IntersectionObserver | undefined
  const alone = () => {
    seen = new IntersectionObserver(([entry]) => entry.intersectionRatio >= WHOLE && (go(), seen!.disconnect()), { threshold: WHOLE })
    seen.observe(el)
  }
  if (parent === window) {
    alone()
    return () => seen?.disconnect()
  }
  let hosted = false
  const heard = (e: MessageEvent) => {
    if (e.source !== parent) return
    if (e.data?.widgetHosted) hosted = true
    if (e.data?.widgetPlay) go()
  }
  addEventListener('message', heard)
  parent.postMessage({ widgetReady: true }, '*')
  const wait = setTimeout(() => hosted || alone(), 500) // long enough for any page that is going to answer
  return () => (removeEventListener('message', heard), clearTimeout(wait), seen?.disconnect())
}
