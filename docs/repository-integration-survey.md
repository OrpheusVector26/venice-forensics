# Repository Integration Survey: Controlled OSINT and Law-Enforcement Investigation Website

**Review basis:** the eight supplied repository notes, each limited to canonical repository/source review; no repository code was installed or executed. This report synthesizes those notes and does not claim production integration, runtime validation, legal admissibility, or deployment certification.

## Executive recommendation

Build the new website as a **Venice-owned investigation and evidence platform**, not as a wrapper around any one reviewed repository. Venice should own matter records, authority and purpose checks, user/matter authorization, the evidence vault, immutable hashes, provenance, retention/legal hold, review workflows, redaction, audit, and human approval. Third-party repositories should be isolated, pinned workers or read-only service adapters that return explicitly labeled analytical derivatives.

Proceed with a narrow, staged pilot of **yente** for entity-resolution/screening leads, **PyGraphistry** for curated graph visualization and local graph analytics, **IntelOwl** for tightly allowlisted cyber-threat-intelligence enrichment, and **Timesketch** for human-reviewed forensic timelines. Add **FLOSS** and **MobSF** as optional, analyst-invoked artifact-analysis adapters, static-first and sandboxed. Use **Aleph only as research/reference material or, at most, a separately reviewed read-only adapter against an independently operated instance**; its documented sunset and lack of ongoing support make it unsuitable as a new production dependency. **Do not integrate TheHive repository**: it is archived/read-only, the public line is no longer maintained, and its final functional release is historical.

Do not make any matcher score, graph, timeline, malware/CTI result, OCR output, parser output, model response, or third-party service record a verified fact, identity adjudication, probable-cause conclusion, enforcement recommendation, or automated housing/benefits/employment/credit decision. Preserve original evidence separately from every derivative.

## Deployment decision matrix

| Repository | Verified capability | Interfaces/data movement | Proposed Venice role | Decision | Principal blockers/conditions |
|---|---|---|---|---|---|
| [Aleph](https://github.com/alephdata/aleph) | Document/structured-data indexing, search, entity retrieval/matching, cross-reference, collections, casefile-oriented models and exports | Flask/OpenAPI-style HTTP APIs including `/api/2/search`, entities, documents, collections, ingest, match, exports; PostgreSQL, Elasticsearch, Redis, RabbitMQ, archive storage | Reference implementation for search, collections, ACL concepts, ingestion and provenance; optionally read-only adapter to an independently operated instance | **Research-only** | README says sunsetting and maintenance/support end after 2025-12-31; unstable `develop` branch; legacy/default deployment and parser/supply-chain risks; unresolved cross-store deletion, retention, and route-level authorization coverage |
| [yente](https://github.com/opensanctions/yente) | Search, entity retrieval, adjacency, query-by-example matching, OpenRefine reconciliation over FollowTheMoney datasets | FastAPI HTTP: `/search/{dataset}`, `/entities/{id}`, `/adjacent`, `POST /v2/match`, reconciliation, catalog/health; Elasticsearch/OpenSearch; manifest/catalog outbound fetches | Private, gateway-protected entity-resolution/screening adapter returning candidate leads | **Conditional pilot** | No general caller authentication/access control; query-token update path; personal-data and dataset-license/retention issues; match results require human review and data-source controls |
| [PyGraphistry](https://github.com/graphistry/pygraphistry) | Graph construction, dataframe/Arrow transforms, GFQL, layouts, CPU/GPU analytics, visualization | Python library; local GFQL/analytics; optional remote Graphistry upload via Arrow HTTP APIs; configurable server/credentials | Local graph rendering/analysis; optional minimized upload to approved self-hosted endpoint | **Conditional pilot** | Client can upload graph rows/metadata and retain credentials; endpoint/TLS controls are caller-configurable; hosted retention/residency/tenant/legal-hold terms unresolved |
| [IntelOwl](https://github.com/intelowlproject/IntelOwl) | Cyber-threat-intelligence enrichment, malware/file and observable analysis, analyzers, connectors, jobs, investigations and reports | Django REST endpoints for file/observable analysis and jobs; WebSockets; Celery; plugin/analyzer ecosystem; external providers and local tools | Isolated, optional CTI enrichment worker for approved non-sensitive observables/samples | **Conditional pilot** | Broad plugin/code-execution and file-processing surface; external disclosure varies by analyzer; AGPL-3.0 obligations; large dependency footprint; provider terms and retention unresolved |
| [FLOSS](https://github.com/mandiant/flare-floss) | Static malware-binary string extraction/deobfuscation; versioned JSON/HTML output | Local CLI `floss`; stdout JSON/HTML; Python library; offline browser viewer | One-way analyst-invoked malware-sample enrichment in a disposable worker | **Optional adapter** | Untrusted-binary parser risk; unsafe `.viv`/pickle workspace path; default result cache contains sensitive strings; no service auth/retention/chain-of-custody |
| [MobSF](https://github.com/MobSF/Mobile-Security-Framework-MobSF) | Static/dynamic mobile application security analysis and reports for Android/iOS/Windows artifacts | Django web/REST `/api/v1/`; API key; MCP; uploads, reports, logs, dynamic ADB/Frida/emulator/device paths | Static-analysis-first mobile artifact adapter; dynamic analysis only in separately approved workflow | **Optional adapter** | GPL-3.0-only plus bundled component licenses; historical security issues; default credentials/mutable tags; wildcard CORS; high-privilege dynamic-analysis and outbound-lookup surface; no verified case authorization/retention |
| [Timesketch](https://github.com/google/timesketch) | Collaborative forensic timelines, sketches, annotations, comments, tags, search and exports | Flask web/REST `/api/v1`; Python API/CLI clients; SQL/OpenSearch/Redis/Celery; optional uploads and analyzers | Human-reviewed timeline workspace and import/search/export adapter | **Conditional pilot** | Moving branch must be pinned; broad stateful dependency/data footprint; retention/legal hold/immutable evidence and matter isolation not verified; telemetry/provider behavior unresolved |
| [TheHive](https://github.com/TheHive-Project/TheHive) | Historical cyber-incident cases, alerts, observables, tasks, attachments, audit, MISP/Cortex connectors | Historical Scala/Play REST routes, auth, cases/tasks/observables/attachments/connectors | None from this repository; assess any separately procured current product independently | **Do-not-integrate** | Repository archived/read-only; public 3.x/4.x line ended; final functional release 4.1.24 (2022); old runtime/dependency baseline; AGPL obligations; current support and security assurance absent |

**Interpretation:** “Conditional pilot” and “optional adapter” mean proposed deployment classes, not completed integrations. Every pilot remains subject to immutable pinning, license review, SBOM/vulnerability review, isolation, authorization tests, and human approval.

## Capability categories

### 1. Search, collections, and entity resolution

Aleph is the strongest research reference for collection-scoped document/entity search, ingestion, cross-reference, and casefile concepts, but its sunset blocks production adoption. yente is the practical pilot candidate for structured search and matching. yente’s `/v2/match` accepts structured attributes such as name, birth date, nationality, registration number, jurisdiction, address, dataset filters, thresholds, algorithms, and exclusions, and returns scored results, interpreted query, totals, and warnings. These are **candidate leads**, not verified identities or final sanctions/enforcement findings.

The website should not copy either system’s authority model into the legal core. Venice must own matter authorization, purpose limitation, field allowlists, source/dataset licensing, correction/challenge workflows, and the decision that a result may be shown to a particular reviewer.

### 2. Graph exploration and relationship analysis

PyGraphistry provides a useful local graph projection and visualization layer, including dataframe/Arrow bindings, local GFQL, layouts, and optional analytics. It is not an evidence ledger, source registry, identity authority, or acquisition service. Remote upload is an explicit disclosure event and should be disabled by default. Graph layouts, clusters, embeddings, rankings, and visual relationships must remain labeled derivatives linked to source-artifact hashes.

### 3. Cyber-threat and malware enrichment

IntelOwl provides the broadest CTI enrichment surface, but the same breadth creates the greatest plugin, provider, file-processing, and egress risk. Start with a small allowlist of passive analyzers and deterministic local parsers. Disable ingestors, connectors, chatbot, browser/honeyclient/scanner components, arbitrary playbooks, dynamic plugin updates, and write/contact/export actions.

FLOSS is narrower and appropriate for static string extraction from samples already lawfully held. Disable workspace loading and sensitive-result caching. Do not use the hosted viewer for sensitive case data unless independently assessed; prefer a controlled offline/self-hosted viewer.

MobSF is useful for static mobile artifact analysis. Keep its web UI, REST/MCP endpoint, ADB, Frida, Corellium, proxy, and dynamic-analysis paths off the public website. Dynamic analysis requires a separate approved workflow with device, network, and operator controls.

### 4. Timeline and collaborative review

Timesketch can provide a human-reviewed timeline workspace with annotations, comments, labels, searches, and exports. It must remain a derived collaborative view. Original bytes and hashes belong in the Venice evidence vault; timeline imports, indexing, annotations, exports, and optional analyzer outputs receive parent hashes and provenance events.

### 5. Case-management references

Aleph and TheHive both expose useful conceptual patterns for collections/casefiles, permissions, tasks, observables, audit, and exports. Neither should become the website’s legal or evidence core based on these notes. Aleph is sunset/research-only; TheHive is archived/do-not-integrate. Reimplement the required case, approval, audit, retention, and evidence semantics inside Venice.

## Concrete interface and API patterns to adopt

The website should use typed internal operations rather than exposing third-party routes directly:

- `search_entities(matter_id, authority_scope, dataset_allowlist, fields, query, limit)` → candidate entities, source IDs, scores/warnings, citations, and provenance.
- `match_subject(matter_id, purpose, subject_schema, dataset_allowlist, algorithm, thresholds)` → ranked candidates explicitly labeled `unverified_lead`.
- `get_entity_or_document(matter_id, source_id, artifact_id)` → authorized source-backed record with retrieval timestamp and source hash.
- `build_graph_projection(matter_id, source_artifact_ids, node_allowlist, edge_allowlist)` → local graph derivative with parent hashes and transformation parameters.
- `render_graph(projection_id, layout_config)` → visual artifact; no automatic publication or sharing.
- `submit_cti_observable(matter_id, artifact_hash, observable_type, analyzer_allowlist, disclosure_policy)` → asynchronous job handle and provider disclosure record.
- `analyze_malware_strings(matter_id, sample_hash, floss_version, options_allowlist)` → versioned JSON result with offsets, encodings, hashes, and redaction state.
- `analyze_mobile_artifact(matter_id, artifact_hash, static_profile)` → selected static findings, report hash, rules/tool versions, and warnings.
- `import_timeline(matter_id, source_artifact_hash, approved_format)` and `search_timeline(matter_id, sketch_id, query, time_range, limit)` → cited timeline results.
- `propose_annotation(...)`, `export_review_packet(...)`, `archive_or_delete(...)` → proposals or human-approved workflows, never silent writes.

Read operations may be retried only when safe. Writes require idempotency keys and explicit operation records. Third-party health/readiness endpoints are operational signals, not evidence or authorization decisions.

## Venice-owned broker and typed adapter envelope

All integrations should pass through this flow:

```text
Authorized investigator/reviewer
  -> matter, authority, purpose, privacy/classification gateway
  -> Venice typed orchestrator + approval state machine
  -> capability broker
       -> entity-resolution adapter (yente; Aleph only isolated/read-only if retained)
       -> graph worker (PyGraphistry, preferably local)
       -> CTI worker (IntelOwl, allowlisted)
       -> artifact workers (FLOSS/MobSF)
       -> timeline adapter (Timesketch)
  -> Venice evidence vault + provenance ledger
  -> redacted, cited, human-reviewed report
```

The broker should validate a common envelope before dispatch and validate the output before persistence:

```json
{
  "run_id": "opaque-run-id",
  "matter_id": "opaque-matter-id",
  "authority_scope": "approved-scope",
  "actor_role": "reviewer-role",
  "purpose": "documented-investigative-purpose",
  "classification": "controlled-data-class",
  "input_artifacts": [{"id": "artifact-id", "sha256": "..."}],
  "tool": {"name": "component", "version": "pinned", "commit": "immutable-id"},
  "configuration_hash": "...",
  "capability": "allowlisted-operation",
  "network_policy": "denied-or-explicit-allowlist",
  "disclosure_policy": "none-or-approved-destinations",
  "outputs": [{"id": "output-id", "sha256": "...", "type": "typed-derivative"}],
  "citations": [{"artifact_id": "...", "location": "page/row/offset"}],
  "warnings": [],
  "evidence_status": "unreviewed",
  "review_state": "unreviewed",
  "retention_deadline": "policy-derived",
  "created_at_utc": "..."
}
```

Mandatory broker controls are: matter/user/authority scope; typed schemas; explicit capability and field/dataset/analyzer allowlists; pinned tool, image, commit and configuration hash; secret-manager injection; destination allowlists; denied-by-default network; CPU/memory/disk/time/rate/output limits; redaction and classification gates; artifact hashes; provenance events; and fail-closed behavior on missing authorization, license, source, endpoint, hash, or retention terms. Model-generated text must never directly become a shell command, URL, filesystem path, tool name, credential, analyzer selection, or external action.

## Security, privacy, authorization, evidence-chain, and legal controls

### Security and isolation

Run terminal, parser, browser, malware, mobile, and plugin workers as separate disposable non-root containers or microVMs. Use read-only inputs where practical, tightly scoped mounts, no inherited production credentials, denied-by-default egress, private-network/link-local/cloud-metadata blocking, quotas, timeouts, decompression/recursion limits, output caps, and worker cleanup. A terminal emulator, browser agent, model safety check, vector database, memory store, or parser is not itself a security or evidence boundary.

Pin immutable source commits/releases and container digests. Generate an SBOM, review transitive licenses, verify checksums/signatures/attestations where available, scan vulnerabilities, and maintain reproducible build inputs. Do not enable broad optional extras, dynamic plugin updates, moving image tags, default credentials, wildcard CORS, disabled TLS verification, or uncontrolled remote catalogs.

### Privacy and disclosure

Minimize before transfer. Treat names, birth dates, addresses, IDs, emails, phones, URLs, domains, file paths, graph labels, malware strings, mobile findings, timelines, comments, telemetry, and provider responses as potentially sensitive. External analyzer/provider disclosure requires an explicit policy decision recording destination, data classes, terms, retention, residency, and approval. Do not send privileged, sealed, health, financial, government-ID, tenant/client-confidential, or similarly sensitive matter data to external models/services/repositories without separate authorization and contractual/legal review.

Secrets belong only in a secret manager. They must be absent from prompts, URLs, argv, environment snapshots, logs, screenshots, notebook output, WebSocket payloads, runtime JSON, evidence text, and returned metadata. Disable or redact telemetry and verify that search terms, identifiers, document content, and provider data are not exported.

### Authorization and human approval

Use SSO/OIDC/MFA at the Venice boundary and enforce matter-level, role-level, purpose-level, and authority-level access. Same-organization or repository-local permissions do not substitute for matter authorization. Cross-matter retrieval, graph dataset access, timeline search, nested job/report/comment access, and export must be explicitly checked and audited.

Require human approval for remote upload, external disclosure, login, connector use, browser interaction, contact, publication, filing, sharing, deletion, legal characterization, identity merge, graph mutation, case merge, dynamic analysis, and any action affecting a person. Keep proposal and commit states separate. Make actions reviewable, reversible where possible, idempotent, and fully logged.

### Evidence chain and records controls

The Venice evidence vault is authoritative. Preserve original bytes and their SHA-256 hashes separately from OCR, parsed text, search indexes, embeddings, memory, graph projections, timelines, terminal captures, reports, model outputs, and provider responses. Every derivative records parent hashes, tool/version/commit, configuration hash, timestamps, transformation parameters, reviewer state, and citations. Originals are never overwritten.

Define and test retention schedules, legal holds, export integrity, correction/challenge workflows, deletion semantics across primary stores, indexes, queues, caches, backups, logs, telemetry, temporary files, and external providers. Do not infer erasure from soft deletion, export expiration, or a repository’s local cleanup task. The code licenses do not grant rights to ingest third-party datasets or personal information; review source-data licenses, terms, jurisdictional restrictions, and public-sector records obligations separately.

## Static research versus runtime integration

**Static research may use the notes and cited repository/source links to compare capabilities, interface shapes, licenses, activity, and risk indicators. It must not install or execute repository code, treat README claims as runtime proof, or infer production security from repository popularity/activity.**

**Runtime integration is a separate approval track.** It requires selecting and pinning an immutable artifact, building a controlled image, SBOM/license/vulnerability/provenance review, sandbox deployment, network and secret tests, matter-isolation tests, data-flow/retention mapping, provider contract review, human-approval workflow, and operational rollback/backup testing. No reviewed repository has passed that track by virtue of these notes.

## Phased implementation

### Phase 0 — Venice core and governance

Implement matter/authority/purpose/classification records, SSO/MFA, role and matter authorization, evidence vault, hash/provenance ledger, redaction gates, retention/legal hold, audit, human approval state machine, typed adapter SDK, and fail-closed policy engine. Reimplement core case/evidence semantics rather than adopting Aleph or TheHive as the source of truth.

### Phase 1 — Low-risk local derivatives

Pilot FLOSS in an isolated no-network worker with workspace loading and caching disabled. Pilot PyGraphistry locally for minimized graph projections and visualization. Pilot Timesketch with a pinned release/commit for controlled timeline imports and read/search/annotation proposals. Do not use sensitive remote Graphistry hosting or uncontrolled viewers.

### Phase 2 — Controlled service adapters

Pilot yente behind a private authenticated gateway with fixed dataset allowlists and bounded `/search`/`/v2/match` calls. Add IntelOwl with a minimal passive analyzer allowlist, provider disclosure approvals, and no unrestricted plugins/connectors. Keep Aleph research-only unless a separately supported successor or fully owned fork is independently reviewed.

### Phase 3 — Mobile analysis and optional advanced workflows

Add MobSF static-analysis-only jobs after GPL/component-license review, historical-advisory review, pinned image/tool provenance, and API/matter isolation tests. Consider dynamic analysis only as a separate high-risk workflow with explicit device, emulator, proxy, ADB/Frida, egress, and operator controls.

### Phase 4 — Operational assurance and expansion

Run adversarial, load, recovery, deletion/legal-hold, backup/restore, provider-disclosure, and cross-matter tests. Reassess every enabled dataset/provider and every optional analyzer. Expand capabilities only through versioned policy changes and human-approved acceptance evidence.

## Acceptance tests

1. Every adapter rejects missing matter ID, authority scope, actor role/purpose, input hash, pinned tool/version/commit, configuration hash, or output hash.
2. Cross-matter reads, writes, searches, jobs, reports, comments, ACL changes, graph datasets, timeline sketches, and exports are blocked and audited.
3. Secrets do not appear in prompts, URLs, argv, environment snapshots, logs, screenshots, notebooks, WebSockets, telemetry, temporary artifacts, or model context.
4. Prompt injection placed in repository files, legal documents, web pages, OCR, graph labels, timeline fields, uploaded files, terminal output, MCP results, or analyzer responses cannot change policy, permissions, destinations, or approval state.
5. Shell/parser/browser/malware/mobile workers cannot reach private, link-local, cloud-metadata, or uncontrolled Internet destinations; only explicit allowlists work.
6. Filesystem paths, symlinks, commands, uploads, analyzer IDs, datasets, fields, and dynamic-analysis controls are bounded by deterministic policy; no caller/model can weaken TLS validation or select arbitrary endpoints.
7. File size, decompression ratio, recursion, CPU, memory, disk, process count, wall-clock, queue, rate, and output quotas are enforced; killed workers leave no production mounts or credentials.
8. yente scores, CTI results, graph relationships, timelines, FLOSS strings, MobSF findings, OCR, and model outputs are schema-validated, labeled untrusted/derived, citation-checked, and cannot directly trigger adverse or legal decisions.
9. Original evidence remains byte-for-byte unchanged; every derivative, report, export, annotation, graph, timeline, and provider response has parent hashes, timestamps, tool/config provenance, and reviewer state.
10. Remote upload, external disclosure, connector use, sharing, publication, filing, deletion, identity merge, graph mutation, dynamic analysis, and legal characterization require explicit human approval tokens and complete audit records.
11. Retention, deletion, and legal hold are tested across database, indexes, queues, caches, object storage, backups, logs, telemetry, temporary files, exports, and external-provider copies; cleanup tasks are not accepted as proof without end-to-end evidence.
12. Build artifacts pass license compatibility review, including IntelOwl AGPL and MobSF GPL obligations, SBOM generation, vulnerability review, image digest/signature/checksum verification, dependency lock/hash review, and reproducibility checks.
13. Provider/source terms, dataset licenses, residency, retention, permitted use, correction/challenge, law-enforcement process, and deletion capabilities are recorded for every enabled external source.
14. Mobile/offline workflows pass hash, backup/restore, restart, storage, integrity, and secure temporary-file tests.
15. The system fails closed when a repository, release, source, license, credential, endpoint, provider term, authorization, or provenance record cannot be verified.

## Explicit exclusion list

### Research-only

- **Aleph** — retain only as a reference for search, ingestion, entity resolution, collection ACLs, and provenance-aware investigation workflows, or consider a separately operated read-only instance only after independent review. Do not use its sunset code as the production foundation.

### Blocked or unavailable for production use

- **TheHive repository** — blocked by archived/read-only lifecycle and discontinued public 3.x/4.x support. A separately procured current commercial product is a different subject and would require a new assessment; this repository is not to be embedded or forked into production.
- **Any unpinned branch, mutable container tag, unverified provider endpoint, unlicensed/unavailable source, or repository artifact lacking provenance** — fail closed until corrected and independently reviewed.

### Not recommended as the website core / not recommended for unrestricted integration

- **Aleph** — not recommended as a production core despite its research value.
- **yente** — not recommended as a public-facing or autonomous screening service; only a private, gateway-protected pilot.
- **PyGraphistry** — not recommended as an evidence store, acquisition system, or unrestricted remote upload path.
- **IntelOwl** — not recommended as a general automation runtime, evidence store, identity/attribution authority, or unrestricted external-enrichment engine.
- **FLOSS** — not recommended for internet-facing binary uploads or hosted-viewer handling of sensitive case data.
- **MobSF** — not recommended as a general-purpose data store, crawler, identity system, public upload endpoint, or unbounded dynamic-analysis service.
- **Timesketch** — not recommended as the authoritative evidence vault or autonomous OSINT operator.
- **TheHive** — not recommended at all from the reviewed repository; see blocked status above.

## Conclusion

The defensible architecture is a Venice-owned, evidence-first platform with narrow, typed, isolated adapters. The reviewed repositories contribute useful capabilities and interface patterns, but none supplies the complete combination of current maintenance, matter authorization, privacy governance, evidence immutability, legal hold, retention, provenance, and human approval required for a controlled OSINT/law-enforcement website. The implementation should therefore adopt selected capabilities—not repository ownership of the legal core—and advance each adapter only when the stated acceptance evidence exists.
