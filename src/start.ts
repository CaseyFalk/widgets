import { hydrate, mount, type Component } from 'svelte'

/**
 * Starts a widget in its page. Where the page already holds the widget as HTML, drawn while building (see
 * "prerender" in vite.config.ts), it takes that over instead of drawing it again. During that build nothing
 * starts: the widget and its props are handed back for the build to draw.
 *
 * These widgets are as tall as their content, which is taller where the embed is narrower. So each tells the page
 * embedding it how tall it is, now and whenever that changes, and the page can make its frame that height (see
 * RESIZER in editor.html). A page that doesn't listen leaves the frame as it was, and the widget scrolls in it.
 */
export function start<Props extends Record<string, unknown>>(component: Component<Props>, props?: Props) {
  if (import.meta.env.SSR) return { component, props }
  const target = document.getElementById('app')!
  if (parent !== window) new ResizeObserver(() => parent.postMessage({ widgetHeight: Math.ceil(document.body.getBoundingClientRect().height) }, '*')).observe(document.body)
  return (target.firstChild ? hydrate : mount)(component as Component, { target, props })
}
