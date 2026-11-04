<script lang="ts">
  import type { FormSpec } from './levels'

  let { spec }: { spec: FormSpec } = $props()

  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  let email = $state('')
  let consent = $state(false)
  let error = $state('')
  let status = $state<'idle' | 'sending' | 'done'>('idle')

  const style = $derived(
    Object.entries(spec.style)
      .map(([k, v]) => `${k}: ${v}`)
      .join('; '),
  )

  // Fakes the network: the point is to show which behaviors were decided, not to subscribe anyone.
  function submit(e: SubmitEvent) {
    e.preventDefault()
    if (spec.invalid && !EMAIL.test(email)) return (error = spec.invalid)
    if (spec.consent && !consent) return (error = spec.consent.error)
    error = ''
    status = 'sending'
    setTimeout(() => (status = 'done'), spec.loading ? 1000 : 300)
  }

  function reset() {
    email = ''
    consent = false
    status = 'idle'
  }
</script>

<div class="card" {style}>
  {#if status === 'done'}
    <p class="success" role="status">{spec.success}</p>
    <button type="button" class="again" onclick={reset}>Try again</button>
  {:else}
    <!-- Without a custom message, leave validation to the browser, as the AI-written versions would. -->
    <form onsubmit={submit} novalidate={!!spec.invalid}>
      {#if spec.heading}<h3>{spec.heading}</h3>{/if}
      {#if spec.blurb}<p class="blurb">{spec.blurb}</p>{/if}
      {#if spec.label}<label class="field-label" for="signup-email">{spec.label}</label>{/if}
      <div class="row {spec.layout}">
        <input
          id="signup-email"
          type="email"
          required
          aria-label={spec.label ? undefined : 'Email address'}
          placeholder={spec.placeholder}
          bind:value={email}
        />
        <button class="submit" disabled={status === 'sending'}>
          {status === 'sending' && spec.loading ? spec.loading : spec.button}
        </button>
      </div>
      {#if spec.consent}
        <label class="consent"><input type="checkbox" bind:checked={consent} /> {spec.consent.text}</label>
      {/if}
      {#if error}<p class="error" role="alert">{error}</p>{/if}
    </form>
  {/if}
</div>

<style>
  .card {
    width: 100%;
    max-width: 380px;
    padding: 14px;
    font-family: var(--font);
    background: var(--card-bg);
    border: var(--card-border);
    border-radius: var(--card-radius);
    color: #2d2d2d;
  }
  h3 {
    margin: 0 0 4px;
    font-size: 16px;
    line-height: 1.25;
  }
  .blurb {
    margin: 0 0 10px;
    font-size: 13px;
    color: #6b7280;
  }
  .field-label {
    display: block;
    margin-bottom: 4px;
    font-size: 13px;
    font-weight: 600;
  }
  h3 + .row {
    margin-top: 8px;
  }
  .row {
    display: flex;
    gap: 6px;
  }
  .row.stacked {
    flex-direction: column;
  }
  input[type='email'] {
    flex: 1;
    min-width: 0;
    padding: 8px 10px;
    font: inherit;
    font-size: 14px;
    border: 1px solid #d1d5db;
    border-radius: var(--radius);
    background: #fff;
  }
  .submit {
    padding: 8px 14px;
    font: inherit;
    font-size: 14px;
    font-weight: 700;
    text-transform: var(--btn-case);
    color: var(--accent-fg);
    background: var(--accent);
    border: none;
    border-radius: var(--radius);
    cursor: pointer;
    white-space: nowrap;
  }
  .submit:disabled {
    opacity: 0.7;
    cursor: progress;
  }
  .consent {
    display: flex;
    gap: 6px;
    align-items: center;
    margin-top: 8px;
    font-size: 12px;
  }
  .error {
    margin: 6px 0 0;
    font-size: 12px;
    color: #c43238;
  }
  .success {
    margin: 0 0 6px;
    font-size: 14px;
    font-weight: 600;
  }
  .again {
    padding: 0;
    font: inherit;
    font-size: 12px;
    color: #6b7280;
    background: none;
    border: none;
    text-decoration: underline;
    cursor: pointer;
  }
</style>
