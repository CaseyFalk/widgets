import { hydrate, mount, type Component } from 'svelte'

/**
 * Starts a widget in its page. Where the page already holds the widget as HTML, drawn while building (see
 * "prerender" in vite.config.ts), it takes that over instead of drawing it again. During that build nothing
 * starts: the widget and its props are handed back for the build to draw.
 */
export function start<Props extends Record<string, unknown>>(component: Component<Props>, props?: Props) {
  if (import.meta.env.SSR) return { component, props }
  const target = document.getElementById('app')!
  return (target.firstChild ? hydrate : mount)(component as Component, { target, props })
}
