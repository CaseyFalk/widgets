<script lang="ts">
  import type { FormSpec } from './levels'

  let { spec }: { spec: FormSpec } = $props()

  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  let name = $state('')
  let email = $state('')
  let password = $state('')
  let error = $state('')
  let status = $state<'idle' | 'sending' | 'done'>('idle')

  const style = $derived(
    Object.entries(spec.style)
      .map(([k, v]) => `${k}: ${v}`)
      .join('; '),
  )

  // Validation is real, using each level's rules. The network is faked: nothing leaves the page.
  function submit(e: SubmitEvent) {
    e.preventDefault()
    if (spec.invalidEmail && !EMAIL.test(email)) return (error = spec.invalidEmail)
    const failed = spec.rules.find((rule) => !rule.pattern.test(password))
    if (failed) return (error = spec.rulesError ?? failed.message)
    error = ''
    status = 'sending'
    setTimeout(() => (status = 'done'), spec.loading ? 1000 : 300)
  }

  function reset() {
    name = ''
    email = ''
    password = ''
    status = 'idle'
  }
</script>

<div class="card" {style}>
  {#if status === 'done'}
    <p class="success" role="status">{spec.success}</p>
    <button type="button" class="again" onclick={reset}>Try again</button>
  {:else}
    <!-- Without a custom message, leave email validation to the browser, as the AI-written versions would. -->
    <form onsubmit={submit} novalidate={!!spec.invalidEmail}>
      {#if spec.heading}<h3>{spec.heading}</h3>{/if}
      {#if spec.blurb}<p class="blurb">{spec.blurb}</p>{/if}
      <div class="fields {spec.layout}">
        {#if spec.placeholders?.name}
          <input type="text" required aria-label="Full name" placeholder={spec.placeholders.name} bind:value={name} />
        {/if}
        <label>
          {#if spec.labels}<span class="field-label">{spec.labels.email}</span>{/if}
          <input
            type="email"
            required={!spec.invalidEmail}
            aria-label={spec.labels ? undefined : 'Email'}
            placeholder={spec.placeholders?.email}
            bind:value={email}
          />
        </label>
        <label>
          {#if spec.labels}<span class="field-label">{spec.labels.password}</span>{/if}
          <input
            type="password"
            required={!spec.invalidEmail}
            autocomplete="new-password"
            aria-label={spec.labels ? undefined : 'Password'}
            placeholder={spec.placeholders?.password}
            bind:value={password}
          />
        </label>
      </div>
      {#if spec.liveRules}
        <ul class="rules" aria-live="polite">
          {#each spec.rules as rule}
            {@const met = rule.pattern.test(password)}
            <li class:met>{met ? '✓' : '○'} {rule.message}</li>
          {/each}
        </ul>
      {/if}
      {#if error}<p class="error" role="alert">{error}</p>{/if}
      <button class="submit" disabled={status === 'sending'}>
        {status === 'sending' && spec.loading ? spec.loading : spec.button}
      </button>
    </form>
  {/if}
</div>

<style>
  .card {
    width: 100%;
    max-width: 520px;
    padding: 12px 14px;
    font-family: var(--font);
    background: var(--card-bg);
    border: var(--card-border);
    border-radius: var(--card-radius);
    color: #2d2d2d;
  }
  h3 {
    margin: 0 0 6px;
    font-size: 16px;
    line-height: 1.25;
  }
  .blurb {
    margin: -3px 0 6px;
    font-size: 13px;
    color: #6b7280;
  }
  .fields {
    display: flex;
    gap: 6px 8px;
  }
  .fields.stacked {
    flex-direction: column;
  }
  label {
    flex: 1;
    min-width: 0;
    display: block;
  }
  .field-label {
    display: block;
    margin-bottom: 2px;
    font-size: 12px;
    font-weight: 600;
  }
  input {
    width: 100%;
    padding: 6px 9px;
    font: inherit;
    font-size: 14px;
    border: 1px solid #8a8a8a;
    border-radius: var(--radius);
    background: #fff;
  }
  .rules {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 8px;
    margin: 6px 0 0;
    padding: 0;
    list-style: none;
    font-size: 12px;
    line-height: 16px;
    color: #5f5f5f;
  }
  .rules li.met {
    color: #17703a;
    font-weight: 600;
  }
  .error {
    margin: 6px 0 0;
    font-size: 12px;
    line-height: 15px;
    color: #c43238;
  }
  .submit {
    width: 100%;
    margin-top: 8px;
    padding: 7px 14px;
    font: inherit;
    font-size: 14px;
    font-weight: 700;
    text-transform: var(--btn-case);
    color: var(--accent-fg);
    background: var(--accent);
    border: none;
    border-radius: var(--radius);
    cursor: pointer;
  }
  .submit:disabled {
    opacity: 0.7;
    cursor: progress;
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
    color: #5f5f5f;
    background: none;
    border: none;
    text-decoration: underline;
    cursor: pointer;
  }
  @media (max-width: 480px) {
    .rules {
      grid-template-columns: 1fr;
    }
  }
</style>
