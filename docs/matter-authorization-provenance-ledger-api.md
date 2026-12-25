# Matter authorization and provenance ledger API specification

## Scope

This API is the Venice-owned control-plane contract for matter authorization, purpose limitation, public-source retrieval decisions, evidence custody, provenance, retention, legal hold, redaction, and human review.

Third-party repositories are not exposed through this API. They are invoked only through typed, isolated adapters after the control plane returns an allow decision.

The API is server-side only. Clients never receive secrets, provider credentials, internal storage paths, or unrestricted adapter routes.

## Design rules

- Every operation is bound to one `matter_id`.
- Every write requires an idempotency key.
- Every authorization decision references an immutable authority-record version.
- Original evidence is immutable and separate from derivatives.
- Every derivative references one or more parent artifact hashes.
- Retention and legal hold are evaluated before retrieval, export, deletion, or release.
- `allow` is a narrow decision for one exact request. It is not a reusable capability.
- Missing authorization, purpose, field allowlist, source terms, destination allowlist, retention state, adapter pin, or provenance capability fails closed.
- Model output, parser output, matcher scores, graph edges, timeline entries, and provider responses remain derived until reviewed by a human.

## Common types

```typescript
type OpaqueId = string;
type Sha256 = `sha256:${string}`;
type UtcTimestamp = string; // RFC 3339 UTC

type Classification = "C1-public" | "C2-controlled" | "C3-sensitive" | "C4-restricted";
type ReviewState =
  | "captured_unreviewed"
  | "derived_unreviewed"
  | "reviewed_supported"
  | "reviewed_conflicted"
  | "reviewed_insufficient"
  | "proposed"
  | "approved"
  | "released"
  | "superseded"
  | "withdrawn";

type MatterStatus = "draft" | "active" | "paused" | "closed" | "archived";
type AuthorityStatus = "draft" | "active" | "expired" | "revoked" | "superseded";
type HoldStatus = "requested" | "active" | "modified" | "released" | "expired";
type Decision = "allow" | "deny";
```

## API envelope

Every response uses a request correlation ID. Error responses contain a stable reason code and no sensitive source content.

```typescript
interface ApiMeta {
  request_id: OpaqueId;
  correlation_id: OpaqueId;
  api_version: "2026-12-01";
  server_time_utc: UtcTimestamp;
}

interface ApiError {
  code: string;
  message: string;
  retryable: boolean;
  audit_event_id?: OpaqueId;
  failed_check?: string;
  details?: Record<string, string | number | boolean>;
}

interface ApiResponse<T> {
  ok: true;
  meta: ApiMeta;
  data: T;
}

interface ApiFailure {
  ok: false;
  meta: ApiMeta;
  error: ApiError;
}
```

## Matter model

```typescript
interface Matter {
  matter_id: OpaqueId;
  external_reference?: string;
  title: string;
  description: string;
  status: MatterStatus;
  classification: Classification;
  owner_actor_id: OpaqueId;
  purpose_summary: string;
  jurisdiction: string[];
  created_at_utc: UtcTimestamp;
  updated_at_utc: UtcTimestamp;
  closed_at_utc?: UtcTimestamp;
  record_version: number;
  record_hash: Sha256;
}
```

A matter cannot become `active` without an active authority record, purpose statement, classification, retention policy, and owner. A closed or archived matter cannot authorize new retrieval.

## Authority record model

```typescript
interface AuthorityScope {
  purpose_code: string;
  purpose_statement: string;
  jurisdiction: string[];
  subject_scope: {
    matter_entity_ids: OpaqueId[];
    bulk_collection: boolean;
    person_search: boolean;
    sensitive_personal_data: "not-authorized" | "limited" | "authorized";
  };
  allowed_source_classes: string[];
  field_allowlist: string[];
  destination_allowlist: string[];
  collection_modes: Array<"single-record" | "bounded-pages" | "approved-api-query" | "local-artifact-analysis">;
  network_policy: "none" | "local-only" | "explicit-destinations-only";
  disclosure_policy: "none" | "approved-destinations-only";
}

interface AuthorityRecord {
  authority_record_id: OpaqueId;
  matter_id: OpaqueId;
  version: number;
  status: AuthorityStatus;
  authority_basis: string;
  verification_method: "matter-owner-confirmed" | "authorized-supervisor-confirmed" | "documented-process-confirmed";
  verified_by_actor_id?: OpaqueId;
  verified_at_utc?: UtcTimestamp;
  effective_from_utc: UtcTimestamp;
  expires_at_utc: UtcTimestamp;
  scope: AuthorityScope;
  classification: Classification;
  retention_policy_id: OpaqueId;
  legal_hold_ids: OpaqueId[];
  supersedes_authority_record_id?: OpaqueId;
  revocation_reason?: string;
  record_hash: Sha256;
}
```

`authority_basis` is a human-supplied record of the stated basis. The API stores and verifies the record; it does not manufacture a warrant, legal order, or legal conclusion.

### Authority endpoints

```text
POST /v1/matters
GET  /v1/matters/{matter_id}
POST /v1/matters/{matter_id}/authority-records
GET  /v1/matters/{matter_id}/authority-records/{authority_record_id}
POST /v1/matters/{matter_id}/authority-records/{authority_record_id}/verify
POST /v1/matters/{matter_id}/authority-records/{authority_record_id}/revoke
```

`POST /verify` creates an immutable verified version and an audit event. Revocation prevents new decisions immediately. Existing retrievals remain subject to review, retention, and legal-hold rules.

## Purpose-limitation model

```typescript
interface RetrievalRequest {
  retrieval_request_id: OpaqueId;
  matter_id: OpaqueId;
  authority_record_id: OpaqueId;
  actor_id: OpaqueId;
  actor_role: string;
  purpose_code: string;
  purpose_statement: string;
  source_class: string;
  destination: string;
  requested_fields: string[];
  subject_reference: OpaqueId;
  collection_mode: "single-record" | "bounded-pages" | "approved-api-query" | "local-artifact-analysis";
  network_policy: "none" | "local-only" | "explicit-destinations-only";
  disclosure_policy: "none" | "approved-destinations-only";
  requested_retention_deadline_utc: UtcTimestamp;
  adapter?: AdapterPin;
  idempotency_key: string;
}

interface AuthorizationDecision {
  decision_id: OpaqueId;
  retrieval_request_id: OpaqueId;
  matter_id: OpaqueId;
  authority_record_id: OpaqueId;
  authority_version: number;
  decision: Decision;
  failed_check?: string;
  reason_code?: string;
  decision_scope?: {
    destination: string;
    source_class: string;
    field_allowlist: string[];
    collection_mode: string;
    disclosure_policy: string;
  };
  approval_token?: string;
  expires_at_utc?: UtcTimestamp;
  policy_version: string;
  audit_event_id: OpaqueId;
  decision_hash: Sha256;
}
```

### Authorization endpoints

```text
POST /v1/matters/{matter_id}/retrieval-authorizations
GET  /v1/matters/{matter_id}/retrieval-authorizations/{decision_id}
POST /v1/matters/{matter_id}/retrieval-authorizations/{decision_id}/revoke
```

The authorization endpoint performs the deterministic checks defined in `matter-authorization-purpose-limitation-spec.md`. It does not perform retrieval. An adapter must present the unexpired decision and approval token before dispatch.

## Adapter pin model

```typescript
interface AdapterPin {
  name: string;
  capability: string;
  version: string;
  immutable_commit_or_digest: string;
  configuration_hash: Sha256;
  license_record_id: OpaqueId;
  network_policy: "denied" | "explicit-allowlist";
  destination_allowlist: string[];
  disclosure_policy: "none" | "approved-destinations-only";
}
```

An adapter is rejected when its version is mutable, its image or commit is absent, its license record is missing, or its network and disclosure policies are broader than the authorization decision.

## Evidence artifact model

```typescript
interface EvidenceArtifact {
  artifact_id: OpaqueId;
  matter_id: OpaqueId;
  kind: "original" | "derived" | "report" | "export" | "annotation" | "timeline" | "graph";
  media_type: string;
  byte_size: number;
  sha256: Sha256;
  parent_artifact_ids: OpaqueId[];
  parent_hashes: Sha256[];
  source_class: string;
  source_locator?: string;
  retrieved_at_utc?: UtcTimestamp;
  captured_by_actor_id: OpaqueId;
  tool_name?: string;
  tool_version?: string;
  tool_commit_or_digest?: string;
  configuration_hash?: Sha256;
  citations: Citation[];
  classification: Classification;
  redaction_state: "not_required" | "needed" | "proposed" | "approved";
  review_state: ReviewState;
  retention_policy_id: OpaqueId;
  legal_hold_ids: OpaqueId[];
  created_at_utc: UtcTimestamp;
  record_hash: Sha256;
}

interface Citation {
  artifact_id: OpaqueId;
  location: string;
  quote_hash?: Sha256;
  source_locator?: string;
}
```

Original artifacts have no parent artifacts. They are never overwritten. Parsed text, OCR, extracted strings, entity leads, graph projections, timeline entries, reports, and exports are derivatives even when generated by a deterministic tool.

### Evidence endpoints

```text
POST /v1/matters/{matter_id}/artifacts
GET  /v1/matters/{matter_id}/artifacts/{artifact_id}
GET  /v1/matters/{matter_id}/artifacts/{artifact_id}/provenance
POST /v1/matters/{matter_id}/artifacts/{artifact_id}/review-proposals
POST /v1/matters/{matter_id}/artifacts/{artifact_id}/redaction-proposals
```

The artifact creation request must include the original SHA-256, parent hashes, actor, tool provenance when applicable, citations, classification, and retention reference. Missing values reject persistence.

## Provenance ledger model

```typescript
interface ProvenanceEvent {
  ledger_event_id: OpaqueId;
  matter_id: OpaqueId;
  sequence_number: number;
  event_type:
    | "matter_created"
    | "authority_verified"
    | "authority_revoked"
    | "retrieval_allowed"
    | "retrieval_denied"
    | "artifact_captured"
    | "derivative_created"
    | "redaction_proposed"
    | "review_recorded"
    | "approval_granted"
    | "approval_revoked"
    | "hold_activated"
    | "hold_released"
    | "export_proposed"
    | "export_released"
    | "retention_expiry_deferred"
    | "deletion_proposed"
    | "deletion_completed"
    | "deletion_failed";
  actor_id: OpaqueId;
  authority_record_id?: OpaqueId;
  request_id?: OpaqueId;
  artifact_ids: OpaqueId[];
  parent_event_hash: Sha256;
  payload_hash: Sha256;
  event_hash: Sha256;
  created_at_utc: UtcTimestamp;
  policy_version: string;
}
```

### Hash construction

The event hash is computed over a canonical JSON object with sorted keys and UTF-8 encoding:

```text
payload_hash = SHA-256(canonical_json(event_payload))
event_hash = SHA-256(canonical_json({
  matter_id,
  sequence_number,
  event_type,
  actor_id,
  artifact_ids,
  authority_record_id,
  request_id,
  parent_event_hash,
  payload_hash,
  created_at_utc,
  policy_version
}))
```

The first event for a matter uses a fixed all-zero parent hash. Events are append-only. A failed write does not advance the sequence. A correction appends a new event and preserves the prior event.

### Ledger endpoints

```text
GET  /v1/matters/{matter_id}/ledger
GET  /v1/matters/{matter_id}/ledger/{ledger_event_id}
POST /v1/matters/{matter_id}/ledger/verify
```

`POST /verify` recomputes the chain from the stored canonical payloads. A mismatch creates a security audit event and blocks report release, export, deletion, and further derivative promotion for the affected matter until reviewed.

## Retention and legal-hold models

```typescript
interface RetentionPolicy {
  retention_policy_id: OpaqueId;
  version: number;
  trigger: "artifact_capture" | "matter_close" | "authority_expiry" | "report_release";
  retention_days: number;
  expiry_at_utc: UtcTimestamp;
  legal_hold_precedence: true;
  covered_artifact_kinds: string[];
  covered_systems: string[];
  owner_actor_id: OpaqueId;
  record_hash: Sha256;
}

interface LegalHold {
  legal_hold_id: OpaqueId;
  matter_id: OpaqueId;
  status: HoldStatus;
  reason: string;
  scope: {
    artifact_ids?: OpaqueId[];
    include_derivatives: boolean;
    include_ledger_events: boolean;
    include_exports: boolean;
    include_provider_copies: boolean;
    include_logs_required_for_verification: boolean;
  };
  requested_by_actor_id: OpaqueId;
  approved_by_actor_id?: OpaqueId;
  effective_from_utc?: UtcTimestamp;
  released_by_actor_id?: OpaqueId;
  released_at_utc?: UtcTimestamp;
  review_date_utc?: UtcTimestamp;
  record_hash: Sha256;
}
```

### Retention and hold endpoints

```text
GET  /v1/matters/{matter_id}/retention
POST /v1/matters/{matter_id}/legal-holds
POST /v1/matters/{matter_id}/legal-holds/{legal_hold_id}/approve
POST /v1/matters/{matter_id}/legal-holds/{legal_hold_id}/modify
POST /v1/matters/{matter_id}/legal-holds/{legal_hold_id}/release
POST /v1/matters/{matter_id}/retention/deletion-proposals
GET  /v1/matters/{matter_id}/retention/deletion-proposals/{proposal_id}
```

Ordinary expiry cannot remove an artifact covered by an active hold. Hold release requires a human approval record and appends a ledger event. Deletion is a proposal until all covered stores report completion or a durable failure state.

## Human-reviewed report models

```typescript
interface ReportPacket {
  report_packet_id: OpaqueId;
  matter_id: OpaqueId;
  version: number;
  state: "draft" | "analyst_review" | "redaction_review" | "supervisor_review" | "approved" | "released" | "superseded" | "withdrawn";
  title: string;
  purpose_statement: string;
  classification: Classification;
  source_artifact_ids: OpaqueId[];
  citation_count: number;
  redaction_count: number;
  approval_requirements: ApprovalRequirement[];
  approvals: ReportApproval[];
  content_hash: Sha256;
  report_hash: Sha256;
  retention_policy_id: OpaqueId;
  legal_hold_ids: OpaqueId[];
  supersedes_report_packet_id?: OpaqueId;
  created_at_utc: UtcTimestamp;
}

interface ApprovalRequirement {
  requirement_id: OpaqueId;
  role: "analyst" | "redaction-reviewer" | "supervisor";
  status: "pending" | "approved" | "rejected";
  required: boolean;
}

interface ReportApproval {
  approval_id: OpaqueId;
  requirement_id: OpaqueId;
  actor_id: OpaqueId;
  approval_token_hash: Sha256;
  approved_at_utc: UtcTimestamp;
  approved_content_hash: Sha256;
  expires_at_utc?: UtcTimestamp;
  decision: "approve" | "reject" | "withdraw";
  reason?: string;
}
```

A report approval is valid only for the exact content hash, source-artifact set, redaction state, classification, and matter version that the reviewer saw. Any change returns the packet to the appropriate prior state and invalidates affected approvals.

### Report endpoints

```text
POST /v1/matters/{matter_id}/reports
GET  /v1/matters/{matter_id}/reports/{report_packet_id}
POST /v1/matters/{matter_id}/reports/{report_packet_id}/transition
POST /v1/matters/{matter_id}/reports/{report_packet_id}/approvals
POST /v1/matters/{matter_id}/reports/{report_packet_id}/release-proposals
POST /v1/matters/{matter_id}/reports/{report_packet_id}/withdraw
```

Release is never automatic. A release proposal checks authority, purpose, classification, citations, redactions, hold state, retention, approval separation, ledger integrity, destination, and recipient. A missing or stale condition denies release.

## Error codes

```text
AUTHORITY_MISSING
AUTHORITY_NOT_ACTIVE
AUTHORITY_EXPIRED
AUTHORITY_REVOKED
MATTER_NOT_ACTIVE
ACTOR_NOT_AUTHORIZED
PURPOSE_MISMATCH
PURPOSE_STATEMENT_INVALID
SOURCE_CLASS_NOT_ALLOWED
FIELD_NOT_ALLOWLISTED
SUBJECT_SCOPE_NOT_ALLOWED
DESTINATION_NOT_ALLOWLISTED
REDIRECT_NOT_ALLOWLISTED
COLLECTION_MODE_NOT_ALLOWED
TERMS_UNVERIFIED
DISCLOSURE_NOT_APPROVED
RETENTION_POLICY_MISSING
LEGAL_HOLD_STATE_UNAVAILABLE
LEGAL_HOLD_BLOCKS_ACTION
ADAPTER_PIN_MISSING
ADAPTER_LICENSE_UNVERIFIED
PROVENANCE_UNAVAILABLE
HASH_MISSING
HASH_MISMATCH
LEDGER_INTEGRITY_FAILED
REVIEW_STATE_INVALID
APPROVAL_MISSING
APPROVAL_STALE
REDACTION_INCOMPLETE
REPORT_CITATION_INCOMPLETE
IDEMPOTENCY_CONFLICT
QUOTA_EXCEEDED
```

## Persistence invariants

1. `matter_id` is present on every authority, retrieval, artifact, ledger, hold, report, approval, and deletion record.
2. Cross-matter foreign-key access is denied at the service layer and audited.
3. Original artifact bytes and original SHA-256 values are immutable.
4. An artifact cannot be marked `approved` without citations, parent hashes where applicable, classification, retention, and a reviewer identity.
5. A report cannot become `released` while any required approval is pending, any redaction is unresolved, a legal hold is unreadable, or ledger verification fails.
6. An active legal hold overrides ordinary retention expiry.
7. A changed authority version invalidates unexpired authorization decisions created from the superseded version.
8. A changed report content hash invalidates approvals for the prior content hash.
9. An adapter cannot select its own destination, capability, version, or disclosure policy.
10. Secrets are stored outside these records and are excluded from URLs, payload hashes, audit text, citations, and report content.
11. Prompt or source text cannot modify policy records, permissions, allowlists, approval state, or ledger sequence.
12. All writes are idempotent and append an audit/provenance event on success or denial.

## Minimum acceptance tests

- Create a matter without authority, then confirm retrieval authorization returns `AUTHORITY_MISSING` and no adapter dispatch occurs.
- Verify an authority, authorize one destination, then confirm a redirect to a second host returns `REDIRECT_NOT_ALLOWLISTED`.
- Request a field outside the allowlist and confirm no source content is stored.
- Revoke an authority version and confirm its outstanding decision cannot be presented to an adapter.
- Capture an original artifact and confirm its bytes and hash cannot be overwritten.
- Create a derivative with a missing parent hash and confirm persistence fails.
- Corrupt one ledger payload and confirm verification fails and report release is blocked.
- Activate a legal hold and confirm ordinary expiry produces no deletion.
- Release a legal hold without the required approval and confirm `APPROVAL_MISSING`.
- Change an approved report’s content and confirm prior approvals become stale.
- Attempt cross-matter artifact retrieval and confirm a denial plus audit event.
- Attempt adapter dispatch without an immutable commit or license record and confirm `ADAPTER_PIN_MISSING` or `ADAPTER_LICENSE_UNVERIFIED`.
- Confirm denial logs contain no secrets or unnecessary source personal data.
