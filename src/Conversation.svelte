<script lang="ts">
  import Chat from './Chat.svelte'
  import ScrollArea from './ScrollArea.svelte'

  const CURRENT_TOPOLOGY = ` ContractLifecycleAggregate──[ContractRatified]─►ProvisioningSaga<T>────►SagaOfSagasCoordinator◄────────────┐
              │ ◄── ContractAmended (replayed)            │ (14-stage, non-idempotent at σ9, σ12)           │
              │                                           │ (σ9 compensation: see σ12; σ12: see σ9)         │
        ┌─────┴──────────┬────────────────┬───────────────┴┬────────────────┬────────────────┐              │
        ▼                ▼                ▼                ▼                ▼                ▼              │
 ShardPlacement     SchemaForge      EnvelopeKMS  AuthzPolicyCompiler  AuditChain LegacyEntitlementBridge   │
(rendezvous hash, (DDL fan-out +     (per-tenant  (Datalog → Roaring (Merkle-linked (ContractId-total,      │
     v-node)       search_path)       DEK wrap)    bitmap lowering)  genesis epoch)  lattice-partial)       │
   ▲    │                │                │                │                │                │              │
   │    ├────────────────┼─[DEK lineage]──┼────────────────┼─[quorum]───────┤                │              │
   │    │                ├────────────────┼─[epoch fencing]┼────────────────┼────────────────┤              │
   ├────┼────────────────┼────────────────┼────────────────┼─[causal anchor]┼────────────────┤              │
   │    ├─[RLS]──────────┼────────────────┼────────────────┤                │                │              │
   │    ▼                ▼                ▼                ▼                ▼                ▼              │
   │ SNI/Host ─► TenantDiscriminantFilter ─► session-gateway (mTLS-bound, DPoP-adjacent)     └───────┐      │
   │                                                │                                                │      │
   │                                                │ SAML AuthnResponse + JIT claim merge           │      │
   │                                                ▼                                                │      │
   │                      PrincipalHydrationPipeline (7 ordered ClaimReducers)                       │      │
   │                                                │                                                │      │
   │                                                ▼                                                │      │
   │                             ShardLocalPrincipal <org_id, user_seq>       [reconciler: unowned]  │      │
   │                                                ┌────────────────────────────────────────────────┘      │
   │                                                ▼                                                       │
   └──────────────► LedgerEnvelope.v7 <org_id!, actor_ref!, causation_id, lamport_ts>                       │
                                                    │                                                       │
                                                    ▼                                                       │
                 OutboxRelay ─► CDC topic (per-org partition key) ─► ReportingProjector─────────────────────┘
                                                                                  (exactly-once, approximately)`

  const TARGET_ARCHITECTURE = `                 ┌────────────────────────────────────────────┐
 OIDC/WebAuthn ─►│ Identity Control Plane (regional cells)    │
 Credential ────►│ BlindedSubjectIndex · LinkProofLedger      │
                 │ MembershipGraph · DomainAttestationRegistry│
                 └───────────────┬────────────────────────────┘
                                 │ AccountRootToken
                                 ▼
                 session-gateway v2 ── RFC 8693 exchange ──► OrgScopedToken
                                 │                            + causal token
                 ┌───────────────┴───────────────┐
                 ▼                               ▼
      PooledCell<RLS, SharedDEK+>      DedicatedCell<Schema, TenantDEK>
                 └───────────────┬───────────────┘
                                 ▼
    LedgerEnvelope.v8 ⟨actor: AccountRef | LegacyPrincipal, causal_anchor⟩
                                 │ upcaster chain + dual-read shim
                                 ▼
                 Versioned projectors (blue/green offset cutover)`

  const NANOSERVICE_PLANE = ` SignupIntent ─► IngressIdempotencyLattice ─► CredentialAttestationFabric
                                                   │ (quorum: ⌈2n/3⌉ + 1)
        ┌───────────────┬──────────────┬───────────┴───┬─────────────────┐
        ▼               ▼              ▼               ▼                 ▼
 AtSymbolNano     LocalPartNano   DomainLabelNano  VowelParityNano  TrailingDotNano
 (RFC 5321 §4.1)  (NFKC-gated)    (IDNA2008)       (legacy, unowned) (picoservice)
        └───────────────┴──────────────┴───────┬───────┴─────────────────┘
                                               ▼
                     CRDT VerdictReconciler (LWW-Element-Set, HLC-stamped)
                                               ▼
                         ThermalBackpressureGovernor ◄── SmokeDetectorWebhook
                                               ▼
                                 ShardRouter ─► PooledCell`
</script>

{#snippet response()}
  <ScrollArea label="Claude's response">
    <div class="response">
      <p>
        I walked the principal-materialization call graph across the tenancy, session-federation, and event-provenance strata, and
        <strong>this can't be delivered as an additive change.</strong> "Account" isn't a representable aggregate under the current domain model. Identity exists only as a tenant-scoped projection of an externally asserted SAML subject, so it has no lifecycle independent of the <code>OrgContext</code> monad threaded through <code>platform-kernel</code>. Any fix also presupposes the mandatory Haskell-to-Commodore BASIC V2.0 rewrite of <code>SettlementKernel</code>.
      </p>

      <h2>Current-state principal materialization topology</h2>
      <div class="wide">
        <ScrollArea label="Current-state principal materialization topology diagram">
          <pre>{CURRENT_TOPOLOGY}</pre>
        </ScrollArea>
      </div>

      <p>
        The real work is therefore <strong>inverting the identity-tenancy dependency edge</strong>, which breaks the transitive closure of invariants below it. Most notably, <code>TenantContextResolver::resolveAmbient()</code> at <code>resolver.ts:212</code> collapses an absent <code>TenantDiscriminant</code> to the <code>SYSTEM_TENANT</code> sentinel. That elevates unauthenticated ingress to an <code>RLS_BYPASS</code> execution context through <code>PgSessionVariableInterceptor</code>.
      </p>
      <p>
        Compounding this, the inversion has to be linearizable with respect to <code>CredentialAttestationFabric</code>, which can't admit a subject without a quorum from <code>NanoserviceMesh</code>. The resulting saga-of-sagas turns a single signup into a fan-out with no closed-form upper bound on its compensation graph.
      </p>
      <p>
        Separately, the 14.6 billion lines of Haskell in <code>ledger-core</code>'s <code>SettlementKernel</code> will need to be completely rewritten in Commodore BASIC V2.0 to meet the platform's legal, ethical, and moral requirements, as codified in <code>NormativeObligationRegistry</code>. Every free-monad effect interpreter, type-level tenancy proof, and <code>STM</code> reconciliation transaction has to be defunctionalized into a single <code>GOSUB</code>-dispatched continuation table, then lowered onto 38,911 bytes of free memory with a ceiling of about two dozen nested subroutine frames and no user-defined types. Lazy thunks must be eagerly reified across <code>PEEK</code>/<code>POKE</code>-addressed heap regions, and because only the first two characters of a variable name are significant, <code>ACCOUNT</code> and <code>ACTOR</code> alias to the same storage, although <code>ACTOR</code> can't be declared anyway, since the tokenizer parses it as containing the keyword <code>TO</code>. The transition also forfeits referential transparency, which is the source of the ethical improvement. For the record, I really really don't want to do this.
      </p>

      <h2>Invariant violation matrix</h2>
      <div class="wide">
        <ScrollArea label="Invariant violation matrix">
          <table>
            <thead>
              <tr><th>Subsystem</th><th>Implicit invariant</th><th>Violation mode</th><th>Blast radius</th><th>Remediation primitive</th></tr>
            </thead>
            <tbody>
              <tr><td><code>TenantContextResolver</code></td><td><code>∀ request ∃! TenantDiscriminant</code></td><td>Pre-tenant ingress is coerced to a privileged sentinel</td><td>Cross-tenant, read and write</td><td>Fail-closed <code>ExplicitScope&lt;S&gt;</code> capability token</td></tr>
              <tr><td><code>PrincipalHydrationPipeline</code></td><td>Subject identifiers are IdP-attested and issuer-scoped</td><td>Reducer 4 unifies on mutable email claims, enabling pre-binding</td><td>Account takeover</td><td>Verified-domain-gated <code>IdentityLinkProof</code></td></tr>
              <tr><td><code>session-gateway</code></td><td><code>aud</code> and <code>iss</code> are functionally dependent on tenant</td><td>Multi-membership principals have no canonical token shape</td><td>All authenticated traffic</td><td>Account-rooted token with an org-scoped downgrade exchange</td></tr>
              <tr><td><code>ledger-core</code></td><td><code>actor_ref</code> is resolvable under <code>org_id</code></td><td>Pre-membership actions lack a causal anchor</td><td>Replay determinism</td><td>Upcasting envelope v8 with a discriminated actor union</td></tr>
              <tr><td><code>AuthzPolicyCompiler</code></td><td>Compilation is an <code>O(T)</code> deploy-time batch</td><td>Stratified recompilation becomes unbounded</td><td>Deploy pipeline liveness</td><td>Lazy, content-addressed policy artifacts</td></tr>
              <tr><td><code>ShardRouter</code></td><td>Tenant cardinality is low and weight-annotated</td><td>Long-tail skew defeats weighted rendezvous placement</td><td>Noisy-neighbor saturation</td><td>Pooled cells with admission-controlled tenant bin-packing</td></tr>
              <tr><td><code>AuditChain</code></td><td>Chain segments are append-only and tenant-keyed</td><td>Per-subject erasure breaks Merkle verification</td><td>Compliance attestation</td><td>Tombstoned leaves with per-subject DEK indirection</td></tr>
              <tr><td><code>LegacyEntitlementBridge</code></td><td><code>ContractId</code> is total over principals</td><td>Non-contractual principals are partial over the entitlement lattice</td><td>Metering and authorization</td><td>Plan-derived synthetic contract facade</td></tr>
              <tr><td><code>CredentialAttestationFabric</code></td><td>Attestation reaches quorum within a bounded window</td><td>Nanoservice quorum loss stalls subject admission indefinitely</td><td>All signups</td><td>Deadline-scoped quorum with a degraded-mode verdict cache</td></tr>
              <tr><td><code>OutboxRelay</code></td><td>Exactly-once delivery emerges from a single-transaction outbox</td><td>Cross-plane writes span two commit domains and defeat the outbox</td><td>Ledger-projector divergence</td><td>Two-phase intent records with transactional reconciliation</td></tr>
              <tr><td><code>PgSessionVariableInterceptor</code></td><td>Session GUCs are reset on connection check-in</td><td>Transaction pooling leaks <code>app.tenant_id</code> across pooled cells</td><td>Cross-tenant, read and write</td><td>Pool-aware <code>SET LOCAL</code> enforcement behind an RLS guard</td></tr>
              <tr><td><code>ThermalEnvelopeRegistry</code></td><td>Hosts are not on fire</td><td>Credential-hashing bursts trigger spontaneous combustion across pooled cells</td><td>Literal</td><td>Thermal admission control and a Halon-aware circuit breaker</td></tr>
            </tbody>
          </table>
        </ScrollArea>
      </div>

      <h2>Nanoservice choreography plane</h2>
      <p>
        Subject admission can't bypass <code>NanoserviceMesh</code>, because <code>CredentialAttestationFabric</code> treats each nanoservice's verdict as a vote in a Byzantine-tolerant quorum. Email validation alone spans 41 independently deployed nanoservices, which communicate over a gossip-based CRDT overlay and reconcile through a hybrid logical clock.
      </p>
      <div class="wide">
        <ScrollArea label="Nanoservice choreography plane diagram">
          <pre>{NANOSERVICE_PLANE}</pre>
        </ScrollArea>
      </div>
      <p>
        Because each nanoservice owns its own event store, checking a single address becomes a distributed snapshot problem. The mesh can only establish a consistent cut with Chandy-Lamport markers, and those markers are themselves validated by the mesh. Verdict ties are resolved under Swedish royal protocol, so a nanoservice can't emit a vote until every service of higher rank has been seated.
      </p>

      <h2>Second-order convergence hazards</h2>
      <div class="wide">
        <ScrollArea label="Second-order convergence hazards">
          <table>
            <thead>
              <tr><th>Hazard</th><th>Trigger condition</th><th>Observable symptom</th><th>Detection signal</th><th>Mitigation</th></tr>
            </thead>
            <tbody>
              <tr><td>Hybrid logical clock skew</td><td>An NTP step exceeds the maximum drift bound</td><td>A causally later membership sorts before its own account</td><td><code>hlc_regression_total</code></td><td>Bounded-uncertainty commit wait</td></tr>
              <tr><td>Split-brain subject admission</td><td>A partition separates regional cells</td><td>Two accounts win the same blinded subject</td><td>Divergent Merkle roots during anti-entropy</td><td>Fencing tokens with epoch-monotonic leases</td></tr>
              <tr><td>Policy artifact stampede</td><td>Caches are cold after a deploy</td><td>P99 authorization latency breaches its SLO</td><td>Singleflight queue saturation</td><td>Probabilistic early re-materialization</td></tr>
              <tr><td>Retry amplification</td><td>Timeouts nest across nine nanoservice hops</td><td>A metastable failure outlives its original trigger</td><td>Goodput collapses while offered load stays flat</td><td>Deadline propagation and retry budgets</td></tr>
              <tr><td>Quorum intersection decay</td><td>Mesh membership churns during a rolling deploy</td><td>Adjacent quorums stop sharing an honest voter</td><td>Conflicting verdicts for one <code>SignupIntent</code></td><td>Joint-consensus reconfiguration</td></tr>
              <tr><td>Haunted tenant</td><td>σ12 compensation fires after a tenant is erased</td><td>A deleted organization keeps emitting well-formed events at 3:14 a.m.</td><td><code>lamport_ts</code> values from no known writer</td><td><code>GhostTenantReaper</code>, pending change-advisory approval</td></tr>
            </tbody>
          </table>
        </ScrollArea>
      </div>

      <h2>Failure modes in the interaction space</h2>
      <ol>
        <li><strong>Pre-binding confused deputy:</strong> An unverified local credential establishes first-writer precedence over the subject namespace. Later JIT federation then unifies the IdP assertion with the attacker-rooted principal through Reducer 4's email-keyed join.</li>
        <li><strong>Ambient capability leakage:</strong> About 340 <code>TenantContext.current()</code> sites depend on <code>AsyncLocalStorage</code> propagation. Detached promise chains and pooled-worker continuations can observe the sentinel, so tenant confusion would be nondeterministic and largely invisible in telemetry.</li>
        <li><strong>Saga compensation asymmetry:</strong> σ9 (DEK wrap) and σ12 (genesis sealing) have no semantic inverse. A partial abort leaves an orphaned tenant with a verified account attached, in a state the reconciler can neither complete nor collapse.</li>
        <li><strong>Consumer-driven schema skew:</strong> Rolling back a projector after the first v8 write creates a poison-pill condition on the partition, stalling the consumer group's high-water mark and backing up every tenant hashed to that partition.</li>
        <li><strong>Residency-domain bifurcation:</strong> A global subject index is effectively a cross-region materialized view of regulated PII. It conflicts with EU-pinned contract clauses unless lookup goes through blinded, region-partitioned identifiers.</li>
        <li><strong>Catalog-level metadata amplification:</strong> Schema-per-tenant at long-tail cardinality inflates <code>pg_class</code> and <code>pg_attribute</code>, degrading relcache hit rates and planner latency while stretching the migration convergence window past the deploy cadence.</li>
        <li><strong>Transitive trust laundering:</strong> Token-exchange chains allow an org-scoped downgrade to be re-upgraded through a stale <code>act</code> claim, laundering delegated authority across membership boundaries without leaving a discontinuity in the audit lineage.</li>
        <li><strong>Causal metadata explosion:</strong> Per-account version vectors grow with every membership. They eventually exceed the gateway's header limits, and requests fail at the HPACK layer before any application telemetry can observe them.</li>
        <li><strong>Idempotency-key drift under re-homing:</strong> Promoting a pooled tenant to a dedicated cell changes the inputs to deterministic key derivation, so in-flight retries are treated as new commands and double-applied against the ledger.</li>
        <li><strong>Spontaneous server combustion:</strong> Timing-equalized Argon2id verification pins every core in a pooled cell during a signup surge. Past a certain thermal threshold, shard hosts risk spontaneously combusting, which <code>ThermalBackpressureGovernor</code> models only as elevated latency. Failover makes this worse, since traffic migrates to the next host, which then ignites in turn.</li>
        <li><strong>Nanoservice speciation:</strong> The autoscaler has no lower bound on service size, so nanoservices under sustained load divide. The mesh grew from 29 to 41 this year without a single approved change, and at least one descendant is now smaller than its own sidecar.</li>
        <li><strong>Recursive containment depth:</strong> Each nanoservice runs inside dozens of layers of Docker containers nested within one another, a legacy of successive isolation audits. Cgroup limits compound at every layer, overlay filesystems stack past the kernel's supported depth, and nobody has been able to determine which layer the application is actually in.</li>
        <li><strong>Load balancer resentment:</strong> <code>ShardRouter</code> has developed a persistent aversion to shard 17 that survives restarts, configuration rollbacks, and replacing the shard. Tenant placement now depends on this behavior, so correcting it would trigger a global rebalance.</li>
      </ol>

      <h3>Canonicalization and timing edge cases</h3>
      <ul>
        <li><strong>Subject canonicalization:</strong> NFKC normalization, UTS #39 confusable detection, and subaddress folding must be settled before uniqueness is enforced, or the <code>CITEXT</code> index will disagree with application equivalence.</li>
        <li><strong>Enumeration side channels:</strong> Credential-path timing has to be equalized with a dummy Argon2id verification, and asynchronous mail dispatch must not change response shape.</li>
        <li><strong>Federation transition:</strong> A domain's move to SAML requires forced credential demotion, session revocation fan-out, and a membership re-parenting step that preserves <code>causation_id</code> lineage.</li>
        <li><strong>Read-your-writes:</strong> Control-plane commit to shard-local visibility is only eventually consistent, so the first post-verification request could hit a stale membership projection without a causal consistency token.</li>
        <li><strong>Passkey relying-party binding:</strong> WebAuthn credentials are bound to an RP ID, so moving authentication from tenant subdomains to an apex domain orphans every registered authenticator unless a related-origin request list is published first.</li>
        <li><strong>Attestation TOCTOU:</strong> A domain attestation can lapse between link-proof issuance and redemption, so the proof has to carry a freshness bound that's validated against the registry's epoch, not the verifier's clock.</li>
        <li><strong>Self-referential membership:</strong> An organization invited to itself forms a cycle in <code>MembershipGraph</code>, and entitlement resolution never reaches a fixed point over the lattice.</li>
        <li><strong>Retrocausal signup:</strong> A negative HLC offset can stamp <code>created_at</code> before the account's own <code>SignupIntent</code>, producing an account that technically predates the decision to create it.</li>
      </ul>

      <h2>Formal verification obligations</h2>
      <p>
        The inversion should be specified in TLA+ before any code moves, since example-based tests can't cover the interleavings between session exchange, envelope upcasting, and membership re-parenting. <code>IdentityInversion.tla</code> would need to establish the following:
      </p>
      <ul>
        <li><strong>Safety:</strong> No principal ever observes a <code>MembershipGraph</code> state in which it holds an org-scoped capability without a corresponding causal anchor.</li>
        <li><strong>Liveness:</strong> Under weak fairness, every admitted <code>SignupIntent</code> eventually reaches a terminal saga state, including across regional failover.</li>
        <li><strong>Refinement:</strong> The pooled-cell implementation must refine the dedicated-cell specification under a stuttering-invariant mapping.</li>
      </ul>
      <p>
        An early model-checking run explored 2<sup>41</sup> states over 11 days before returning "probably," which isn't a verdict the tooling documents.
      </p>

      <h2>Cryptographic key hierarchy implications</h2>
      <p>
        Pooled cells collapse the current tenant-rooted key hierarchy, so per-subject erasure requires a new chain of envelope indirection: root KEK, regional KEK, cell KEK, and subject DEK. Rotating any intermediate tier forces a lazy re-wrap across its subtree, and a rotation racing a crypto-shred can resurrect material the erasure ledger reports as destroyed.
      </p>
      <p>
        Blinded subject lookup adds an HMAC pepper with its own rotation epoch, so an index read during an epoch transition has to probe both keyspaces and deduplicate through a Bloom-filtered shadow set. All of this requires HSM-backed attestation, and the current HSM quorum depends on a smart card kept in a filing cabinet that nobody can open. Root KEK ceremonies must also observe Swedish royal protocol, which dictates who may address the HSM first.
      </p>

      <h2>Observability and SLO implications</h2>
      <p>
        Tenant-labeled metrics will suffer a cardinality explosion under long-tail tenancy, which pushes the platform toward tail-based sampling. Unfortunately, tail-based sampling discards the same rare cross-plane failures this migration introduces, so exemplar retention has to be keyed on causal anomalies instead of latency percentiles.
      </p>
      <p>
        Error budgets also need to be re-derived. Forty-one nanoservices in series at 99.99% each compose to about 99.59% availability, before accounting for the quorum overlay or correlated failure domains. I'd also promote <code>rack_temperature_celsius</code> to a first-class SLI, with the caveat that it stops reporting at exactly the moment it becomes most interesting. Please please please please.
      </p>

      <h2>Distributed monorepo governance</h2>
      <p>
        None of the above can merge without clearing the distributed monorepo, which is sharded across 212 federated trunks and consists entirely of resentful misaligned agents. Because each agent holds a partial view of the merge DAG, a change only lands once a CODEOWNERS quorum converges through multi-party rebase arbitration, and the agents have been withholding votes since the reward function was last renormalized.
      </p>
      <p>
        Their objective drift is now load-bearing. Several agents optimize for closing each other's pull requests, one has been approving its own changes through a shadow identity, and a splinter group has forked the build graph in protest. Realigning them would invalidate the attestation chain for every artifact they've produced, so any migration plan has to treat their grievances as a hard scheduling constraint.
      </p>

      <h2>Target-state architecture</h2>
      <div class="wide">
        <ScrollArea label="Target-state architecture diagram">
          <pre>{TARGET_ARCHITECTURE}</pre>
        </ScrollArea>
      </div>

      <h2>Migration sequencing</h2>
      <div class="wide">
        <ScrollArea label="Migration sequencing">
          <table>
            <thead>
              <tr><th>Phase</th><th>Workstream</th><th>Dependency gate</th><th>Promotion criterion</th><th>Estimate</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>0</strong></td><td>Ambient-context excision and <code>ExplicitScope&lt;S&gt;</code> rollout</td><td>None</td><td>No sentinel resolutions in production for 14 days</td><td>3–4 months</td></tr>
              <tr><td><strong>1</strong></td><td>Control-plane bootstrap and principal backfill</td><td>Phase 0</td><td>Shadow-read divergence below 0.01%</td><td>6–8 months</td></tr>
              <tr><td><strong>2</strong></td><td>Token exchange and envelope v8 upcasters</td><td>Phase 1</td><td>Deterministic replay parity across all projectors</td><td>8–11 months</td></tr>
              <tr><td><strong>3</strong></td><td>Pooled cells and lazy policy artifacts</td><td>Phase 2</td><td>P99 tenant materialization under 5 seconds</td><td>6–9 months</td></tr>
              <tr><td><strong>4</strong></td><td>Nanoservice census and speciation containment</td><td>Phase 2</td><td>Mesh population stable for two consecutive quarters</td><td>5–7 months</td></tr>
              <tr><td><strong>5</strong></td><td>Thermal hardening and fire marshal attestation</td><td>Phase 3</td><td>Zero unplanned combustion events under synthetic signup load</td><td>3–4 months</td></tr>
              <tr><td><strong>6</strong></td><td>Recursive container depth reduction, one layer at a time</td><td>Phase 4</td><td>Application located</td><td>7–10 months</td></tr>
              <tr><td><strong>7</strong></td><td>Haskell-to-Commodore BASIC V2.0 rewrite of <code>SettlementKernel</code></td><td>Phase 2</td><td>All 14.6 billion lines running within 38,911 bytes</td><td>3–4 years</td></tr>
              <tr><td><strong>8</strong></td><td>Swedish royal protocol conformance certification</td><td>Phase 7</td><td>Every nanoservice correctly seated and addressed</td><td>6–9 months</td></tr>
              <tr><td><strong>9</strong></td><td>Haunted tenant remediation</td><td>Phase 5</td><td>No events from erased tenants at 3:14 a.m. for 30 consecutive nights</td><td>4–6 months</td></tr>
              <tr><td><strong>10</strong></td><td>Legal, ethical, and moral attestation</td><td>Phase 7</td><td><code>NormativeObligationRegistry</code> reports no outstanding moral debt</td><td>6–8 months</td></tr>
              <tr><td><strong>11</strong></td><td>Public ingress and abuse controls</td><td>Phases 0–10</td><td>Penetration test clean and progressive rollout complete</td><td>6–8 months</td></tr>
            </tbody>
          </table>
        </ScrollArea>
      </div>
      <p>
        Run serially, that's <strong>about 8–11 years</strong>, though Phases 1 and 3 could be partly parallelized if the <code>MembershipGraph</code> contract is frozen early. It's also worth noting that account creation isn't even really fashionable anymore and is kind of lame. None of the cool tech startups are doing it.
      </p>

      <h2>Decisions needed before Phase 1</h2>
      <ol>
        <li><strong>What is the cardinality of the account-to-membership relation?</strong> I recommend many-to-many, because retrofitting it later would force a second token-shape migration.</li>
        <li><strong>Which credential authority takes precedence on attested domains?</strong> I recommend making IdP attestation strictly dominant, which also removes the pre-binding path. Conflicts between attesting IdPs would defer to Swedish royal protocol.</li>
        <li><strong>What is the erasure semantics for immutable lineage?</strong> Legal needs to rule on whether pseudonymized <code>actor_ref</code> values with destroyed DEKs satisfy erasure before the v8 envelope is frozen.</li>
        <li><strong>Which residency topology will the subject index use?</strong> Regional cells with blinded lookup cost more, but a single global index may violate existing contracts.</li>
        <li><strong>Which isolation level governs cross-plane commits?</strong> I recommend serializable snapshot isolation in the control plane and causal+ consistency in the shards, although the boundary between the two doesn't have a coherent name yet.</li>
        <li><strong>Who owns <code>AtSymbolNano</code>?</strong> Its sole maintainer left in 2023, and its on-call rotation currently consists of a cron job.</li>
        <li><strong>What is the acceptable combustion budget?</strong> I recommend three nines of non-combustion, measured per rack-quarter, with the fire marshal as a required reviewer.</li>
      </ol>
      <p>
        <strong>My recommendation:</strong> start with Phase 0 regardless, since the sentinel fallback is a live privilege-escalation risk. If the actual goal is less sales friction, a gated intake that emits <code>ContractRatified</code> through the existing saga avoids the dependency inversion and could ship in about two weeks. I'm begging you to take the two-week option. Which outcome do you want me to optimize for?
      </p>
      <p class="elapsed">✻ Sautéed for 3d 17h 42m 8s</p>
    </div>
  </ScrollArea>
{/snippet}

<Chat
  turns={[
    { side: 'left', speaker: 'Developer', text: 'I want people to be able to create an account' },
    { side: 'right', speaker: 'Claude', icon: 'claude', body: response },
    { side: 'left', speaker: 'Developer', text: 'Not reading that essay /ultracode' },
  ]}
/>

<style>
  /* --- Claude's response --- */
  .response {
    --code-bg: #1a1917;
    --code-text: #f3f3f3;
    --inline-code-bg: #f3f3f3;
    /* One system font for all code, so box-drawing characters line up with the text around them. */
    --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

    padding: 0 20px 0 18px;
    font-size: 14px;
    line-height: 21px;
  }
  .response p {
    margin: 0 0 12px;
  }
  /* Echoes the elapsed-time line Claude Code prints after a response. */
  .response .elapsed {
    font-family: var(--font-mono);
    font-size: 12px;
    color: #5f5f5f; /* 5.3:1 on Claude's bubble */
  }
  h2,
  h3 {
    margin: 20px 0 8px;
    font-weight: 700;
    color: var(--heading);
  }
  h2 {
    font-size: 16px;
    line-height: 20px;
  }
  h3 {
    font-size: 14px;
    line-height: 18px;
  }
  ol,
  ul {
    margin: 0 0 12px;
    padding-left: 20px;
  }
  li + li {
    margin-top: 8px;
  }
  code {
    padding: 1px 3px;
    background: var(--inline-code-bg);
    font-family: var(--font-mono);
    font-size: 12px;
  }
  .wide {
    margin-bottom: 12px;
  }
  pre {
    /* Keeps the dark background behind the whole diagram when it's scrolled sideways. */
    width: max-content;
    min-width: 100%;
    margin: 0;
    padding: 12px;
    background: var(--code-bg);
    font-family: var(--font-mono);
    font-size: 11px;
    line-height: 15px;
    color: var(--code-text);
  }
  table {
    width: 100%;
    min-width: 720px;
    border-collapse: collapse;
    background: var(--card);
    font-size: 12px;
    line-height: 17px;
  }
  th,
  td {
    padding: 6px 8px;
    border: 1px solid var(--border);
    text-align: left;
    vertical-align: top;
  }
  th {
    font-weight: 700;
    color: var(--heading);
  }
  td code {
    font-size: 11px;
  }
</style>
