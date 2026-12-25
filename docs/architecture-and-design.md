# Architecture & Design

## Chosen direction

Three directions were considered: **forensic night console** (0.63) — restrained dark operations UI with ink-black panels and amber evidence accents; **civic records room** (0.08) — warm paper, municipal blue, and archival tables; **signal atlas** (0.04) — pale slate canvas with vivid topology lines and map-like panels. The chosen direction is forensic night console because it supports long review sessions, makes evidence states legible, and separates authoritative controls from derived analysis.

## Design movement

Forensic night console: a fusion of mission-control instrumentation, archivist metadata, and quiet incident-response tooling. It is serious without being theatrical, and precise without looking like a generic SaaS dashboard.

## Core principles

1. **Authority before analysis** — matter scope, purpose, classification, and legal hold appear before analytical content.
2. **Evidence has lineage** — every derivative is paired with a hash, parent artifact, tool state, and reviewer state.
3. **Calm density** — compact tables and cards, generous rhythm, no decorative charts that obscure provenance.
4. **Human gate, not autopilot** — proposals and unreviewed leads can be inspected, never silently promoted.

## Color philosophy

The canvas is near-black graphite to reduce glare. Warm parchment text is used for human-readable records. Acid-lime marks healthy controls and verified custody, while amber identifies review gates and derived content. Coral is reserved for blocked or high-risk paths. Saturated blue-violet is used sparingly for active navigation and selection, signaling system state rather than trust.

## Layout paradigm

A fixed rail establishes the chain of custody; a wide, asymmetric workbench places the selected matter and control notice in the first reading zone. Dense evidence/analysis panels stack into a vertical reading path rather than a dashboard grid. The “matter strip” behaves like a case file spine, and primary content uses split panes with a persistent provenance column.

## Signature elements

- A thin amber **evidence rail** running beside matter and artifact names.
- Monospaced **hash chips** and provenance breadcrumbs used as visual evidence markers.
- Small **state capsules** (`AUTHORIZED`, `UNREVIEWED`, `PROPOSAL`, `BLOCKED`) with consistent color semantics.

## Interaction philosophy

Interactions expose scope and consequence before action. Hover and focus states reveal why an action is available. Safe sample interactions update local UI state and toast confirmations; any action that would disclose, export, delete, merge, or execute is represented as a proposal or disabled gate.

## Animation

Use short 160–220ms opacity/translate transitions for panel and tab changes. A subtle scanline shimmer may appear only on the sample-data banner and status pulse; avoid looping motion in dense evidence tables. No animation should imply a live external feed.

## Typography system

Use a clean sans-serif for labels and prose, with a condensed display feel achieved through tight tracking and uppercase micro-labels. Use system `Inter`/`ui-sans-serif` for readable body copy and `ui-monospace` for hashes, IDs, timestamps, and tool versions. Headings use tighter letter spacing and medium weight rather than oversized marketing typography.

## Brand essence

A controlled investigation workbench for teams who need to move from public leads to human-reviewed evidence without losing scope, lineage, or restraint. Personality: **exact, guarded, accountable**.

## Brand voice

Headlines are operational and specific; CTAs name the next safe step. Example lines: “Evidence is authoritative. Analysis is provisional.” / “Request review — do not publish.”

## Wordmark & logo

A compact `O`/`I` monogram formed from two offset brackets, suggesting a protected evidence boundary and a path through a record. Pair the monogram with a small-caps wordmark; never use a generic shield or magnifying glass.

## Signature brand color

Custody Amber `#F5B74A` — a warm, high-legibility marker for chain-of-custody and review gates.

## Technical architecture

- **Frontend**: React + TypeScript + Tailwind in the managed web-db-user starter.
- **Backend**: starter Express/tRPC boundary retained for Venice-owned records, with a server-only controlled Venice adapter exposed through authenticated procedures. The first preview still uses local sample fixtures and does not invoke external acquisition from UI actions.
- **State**: React local state for selected matter, active workspace view, filter, and safe proposal interactions.
- **Data model boundary**: matter, authority/purpose, artifact, derivative, provenance event, adapter policy, review packet, legal hold.
- **Adapter envelope**: every future dispatch must carry run ID, matter ID, authority scope, actor role, purpose, classification, parent artifact hashes, pinned tool/version/commit, configuration hash, capability allowlist, network/disclosure policy, output hashes, citations, warnings, evidence status, review state, and retention deadline.
- **Fail-closed policy**: absent authorization, source/license/endpoint, pinned artifact, hash, retention term, or human approval blocks dispatch or promotion.
- **Venice adapter boundary**: `server/veniceAdapter.ts` is the only provider integration. Chat, search, and scrape require a short-lived HMAC-signed decision from the Venice control plane; the client cannot provide an actor ID or provider credential. The decision binds matter, human-verified authority/version, purpose, source class, fields, collection mode, exact HTTPS destination allowlist, no-disclosure policy, and expiry.
- **Network controls**: the adapter calls only the fixed Venice API host plus explicitly allowlisted public HTTPS destinations validated from returned search results. It rejects HTTP, credentials, non-default ports, private/link-local/metadata destinations, broad wildcards, unlisted models, and oversized/invalid upstream responses. It never follows redirects, rotates proxies, bypasses CAPTCHAs, crawls autonomously, or makes adverse decisions.
- **Provenance controls**: each accepted operation returns policy, matter, authority, decision, request hash, output hash, unreviewed state, and retention/legal-hold metadata. API keys and HMAC secrets remain managed server secrets and are excluded from hashes and logs.
- **APK artifact boundary**: the CT Farm APK is represented by `evidence/ct-farm-apk-static-analysis.json` as an original, hash-sealed, static-only artifact. The UI may render inventory and static indicators, but may not install, launch, emulate, control a device, disclose credentials, or contact extracted endpoints. A live-looking embedded key is redacted from the fixture and never treated as an operational secret.
- **Future adapter classifications**: yente (conditional pilot), PyGraphistry (conditional/local-first), IntelOwl (conditional/passive allowlist), Timesketch (conditional/human-reviewed), FLOSS (optional/offline static), MobSF (optional/static-first), Aleph (research-only), TheHive (do not integrate).

## Preview limitations

No repository code is installed or executed. No external provider is contacted. The interface presents sample records and adapter policies as a planning/UX preview only.

## Untrusted design-reference boundary

The supplied ADVANCED LEA AI V4.1 text is treated only as an untrusted design reference. Safe concepts adopted into the preview are typed authorization records, durable hash-linked provenance, artifact hashing, explicit retention, redaction, and human-reviewed state transitions. Generated warrant IDs and enum-only authorization are replaced by human-verified authority records. Autonomous `target_url` execution, proxy/remote execution, and any exposed acquisition workflow are excluded; future acquisition must be a denied-by-default, human-approved, typed adapter with an explicit destination allowlist. The Venice evidence/provenance ledger is authoritative rather than in-memory chain state. Truth-protocol word filters and neural/memory abstractions are explicitly non-authoritative.
