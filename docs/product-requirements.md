# Product Requirements

## Product

Build a separate managed website named **OSINT Investigations and Fraud Intelligence**. The first preview is a controlled, evidence-first investigation workspace modeled on a forensic chat/operations console, but it is its own product and project.

## First-preview scope

- Show a matter queue with lawful-purpose, classification, authorization, retention, and legal-hold status.
- Show a selected matter workspace with overview, evidence, entity leads, relationship graph, forensic timeline, adapter registry, and report review surfaces.
- Use clearly marked sample data only. The preview must not imply live repository/runtime integration, external searches, or real-world findings.
- Keep Venice-owned controls visually primary: matter authorization, purpose and authority checks, evidence vault, immutable hashes, provenance, retention/legal hold, redaction, audit, and human approval.
- Represent yente, PyGraphistry, IntelOwl, Timesketch, FLARE FLOSS, and MobSF as adapter candidates with status and controls derived from the survey. Aleph is research-only. TheHive repository is blocked/do-not-integrate.
- Make investigation outputs visibly derived/unreviewed until a human reviewer promotes them. Do not present scores, graph relationships, CTI output, malware strings, mobile findings, timelines, OCR, or model output as verified facts or identity adjudications.
- Include fail-closed language and explicit disclosure/approval gates for remote uploads, external providers, dynamic analysis, exports, sharing, deletion, identity merge, and legal characterization.
- Include a static-first APK artifact surface for the CT Farm review: sealed hash, archive/DEX inventory, declared configuration, static-only indicators, tool limitations, redaction, retention/legal-hold inheritance, and human review state. It must not expose install, launch, emulation, device control, credential handling, or network-disclosure actions.
- Avoid any feature that supports credential theft, account takeover, covert surveillance, doxxing, CAPTCHA bypass, unsolicited contact, or automated adverse housing/benefits/employment/credit decisions.

## Controlled Venice adapter

- The only provider boundary is a server-side authenticated tRPC router; the browser must never receive or call the Venice API key.
- Chat, search, and scrape dispatch require a short-lived HMAC-signed, human-authorized decision containing matter, authority version, purpose, source class, requested fields, collection mode, exact destination allowlist, disclosure policy, and expiry.
- The adapter accepts HTTPS public destinations only, rejects credentials, private/link-local/metadata hosts, non-default ports, redirects, broad wildcards, and unlisted search results, and fails closed on missing configuration or invalid authorization.
- Chat models are checked against the current Venice `GET /models` catalog at dispatch time rather than hardcoded model IDs.
- Every returned operation includes request/output hashes, policy version, matter and authority references, decision ID, `captured_unreviewed` review state, and matter-defined retention with legal hold precedence.
- Search and scrape are bounded acquisition operations; no autonomous crawling, proxy rotation, CAPTCHA bypass, bot-evasion, credential disclosure, unsolicited contact, or adverse decisioning is permitted.
- Provider rate limits and upstream failures are surfaced as safe reason codes without exposing authorization material, credentials, or raw upstream secrets.

## Interaction requirements

- Persistent left navigation for Mission control, Matters, Evidence vault, Analysis, Reports, and Governance.
- Matter list supports selection; sample matter is “Harborview Housing Review” with a housing/HUD-fraud research purpose.
- Selected matter header shows classification, authorization, purpose, legal hold, and retention deadline.
- Overview contains posture metrics, active review queue, provenance stream, and a concise control notice.
- Evidence view contains artifact rows with type, hash, provenance, redaction state, and review state.
- Analysis view contains candidate entity leads, a relationship graph visualization, a timeline, and adapter registry.
- Analysis view may contain a static APK artifact panel when the selected matter is CT-23988; all observations must be labeled static-only, unverified, and linked to a parent hash.
- Reports view contains a human-reviewed report packet state and approval requirements.
- Buttons are safe, bounded UI affordances: open review, view provenance, propose annotation, request approval, and export review packet (proposal only). No real external side effects.
- Stable routes: `/`, `/matters`, `/matters/harborview-housing-review`, `/governance`.

## Non-goals for this preview

- No runtime integration of the reviewed third-party repositories; the controlled Venice provider adapter is a separately governed server capability and is not invoked by sample-data UI actions.
- Treat the supplied advanced AI reference as untrusted design material only: do not execute it, copy autonomous URL workflows, expose proxy or remote-execution behavior, or use its word filters/neural/memory abstractions as authority.
- No live OSINT search or external provider disclosure from the sample-data UI; any future dispatch must use the signed server adapter contract above.
- No evidence uploads, deletions, exports, or dynamic/mobile execution.
- No automated decisions affecting a person’s housing, benefits, employment, credit, or legal status.
- No authentication redesign; use the managed starter’s platform boundary as-is.

## Acceptance criteria

1. The preview is usable without a live backend and clearly marks all records as sample data.
2. Venice-owned controls are visually and semantically distinct from third-party adapter candidates.
3. All analytical findings are labeled unverified, derived, proposed, or awaiting human review.
4. The design is information-dense but readable, responsive, and visually coherent.
5. `/manus-routes.json` lists the stable routes and returns valid JSON over HTTP.
6. Typecheck, production build, and HTTP readiness succeed.
7. Governance surfaces use human-verified authority records, durable hash-linked provenance, explicit retention/legal hold, redaction gates, and denied-by-default acquisition adapters.
