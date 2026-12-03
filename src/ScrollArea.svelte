<script lang="ts">
  import { onMount, type Snippet } from 'svelte'
  import { thumbMetrics } from './scrollThumb'

  let { label, children }: { label: string; children: Snippet } = $props()

  const SHOW_AFTER_SCROLL_MS = 900

  let area: HTMLDivElement
  let viewport: HTMLDivElement
  let vertical = $state<ReturnType<typeof thumbMetrics>>(null)
  let horizontal = $state<ReturnType<typeof thumbMetrics>>(null)
  let scrolling = $state(false)
  let dragging = $state(false)
  let hideTimer: ReturnType<typeof setTimeout>

  function measure() {
    vertical = thumbMetrics(viewport.clientHeight, viewport.scrollHeight, viewport.scrollTop)
    horizontal = thumbMetrics(viewport.clientWidth, viewport.scrollWidth, viewport.scrollLeft)
  }

  function onScroll() {
    measure()
    scrolling = true
    clearTimeout(hideTimer)
    hideTimer = setTimeout(() => (scrolling = false), SHOW_AFTER_SCROLL_MS)
  }

  function startDrag(event: PointerEvent, axis: 'x' | 'y') {
    const thumb = event.currentTarget as HTMLElement
    const metrics = axis === 'y' ? vertical : horizontal
    if (!metrics) return
    event.preventDefault()
    thumb.setPointerCapture(event.pointerId)
    dragging = true
    const start = axis === 'y' ? event.clientY : event.clientX
    const startOffset = axis === 'y' ? viewport.scrollTop : viewport.scrollLeft
    const move = (e: PointerEvent) => {
      const moved = ((axis === 'y' ? e.clientY : e.clientX) - start) * metrics.scrollPerPixel
      if (axis === 'y') viewport.scrollTop = startOffset + moved
      else viewport.scrollLeft = startOffset + moved
    }
    const end = () => {
      dragging = false
      thumb.removeEventListener('pointermove', move)
      thumb.removeEventListener('pointerup', end)
      thumb.removeEventListener('pointercancel', end)
    }
    thumb.addEventListener('pointermove', move)
    thumb.addEventListener('pointerup', end)
    thumb.addEventListener('pointercancel', end)
  }

  // The thumb sits on top of the viewport, not inside it, so wheel events over it would otherwise skip
  // straight to the page. Once the viewport can't scroll any further, they still pass through to the page.
  function forwardWheel(event: WheelEvent) {
    if (!(event.target as Element).closest('.thumb')) return
    const pixels = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? viewport.clientHeight : 1
    const { scrollTop, scrollLeft } = viewport
    viewport.scrollTop += event.deltaY * pixels
    viewport.scrollLeft += event.deltaX * pixels
    if (viewport.scrollTop !== scrollTop || viewport.scrollLeft !== scrollLeft) event.preventDefault()
  }

  onMount(() => {
    area.addEventListener('wheel', forwardWheel, { passive: false })
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    for (const child of viewport.children) observer.observe(child)
    measure()
    return () => {
      area.removeEventListener('wheel', forwardWheel)
      observer.disconnect()
      clearTimeout(hideTimer)
    }
  })
</script>

<div class="area" class:visible={scrolling || dragging} bind:this={area}>
  <!-- Focusable so keyboard users can scroll it, since the indicator itself is pointer-only. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div class="viewport" bind:this={viewport} onscroll={onScroll} role="region" aria-label={label} tabindex="0">
    {@render children()}
  </div>
  {#if vertical}
    <div
      class="thumb y"
      aria-hidden="true"
      style="height: {vertical.size}px; transform: translateY({vertical.position}px)"
      onpointerdown={(event) => startDrag(event, 'y')}
    ></div>
  {/if}
  {#if horizontal}
    <div
      class="thumb x"
      aria-hidden="true"
      style="width: {horizontal.size}px; transform: translateX({horizontal.position}px)"
      onpointerdown={(event) => startDrag(event, 'x')}
    ></div>
  {/if}
</div>

<style>
  .area {
    position: relative;
    flex: 1;
    min-width: 0;
    min-height: 0;
    display: flex;
  }
  .viewport {
    flex: 1;
    min-width: 0;
    overflow: auto;
    scrollbar-width: none;
  }
  .viewport::-webkit-scrollbar {
    display: none;
  }
  .viewport:focus-visible {
    outline: 2px solid #fd4d57;
    outline-offset: 1px;
  }
  /* AO design system: sharp corners, grey, mid-grey when active, 200ms transitions. */
  .thumb {
    position: absolute;
    background: #c3c3c3;
    opacity: 0;
    transition:
      opacity 200ms,
      background-color 200ms;
    touch-action: none;
  }
  .thumb.y {
    top: 0;
    right: 0;
    width: 4px;
  }
  .thumb.x {
    bottom: 0;
    left: 0;
    height: 4px;
  }
  /* A larger grab area than the thumb itself. */
  .thumb::before {
    content: '';
    position: absolute;
    inset: -4px;
  }
  .area:hover .thumb,
  .area:focus-within .thumb,
  .visible .thumb {
    opacity: 1;
  }
  .thumb:hover,
  .thumb:active {
    background: #757575;
  }
</style>
