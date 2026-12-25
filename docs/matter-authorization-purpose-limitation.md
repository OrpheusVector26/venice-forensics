# Matter authorization and purpose-limitation specification

## Status and scope

This specification defines the mandatory preflight check for every public-source retrieval in the OSINT Investigations and Fraud Intelligence workspace. It applies to manual retrieval, scheduled retrieval, parser-backed retrieval, browser retrieval, API calls, search-engine queries, and third-party adapters.

The check runs at the Venice boundary before a network request, browser navigation, upload, connector call, or adapter dispatch. A request that fails any required check is not sent.

## Governing rule

A retrieval is permitted only when a human-verified matter authority record authorizes the actor, purpose, source class, fields, subject scope, destination, and retention treatment for the requested operation.

A daily quota, public availability, provider API key, repository-local permission, or tool readiness signal does not grant authority. A generated identifier, model output, matcher score, or enum value cannot substitute for a verified authority record.

## Required records

### Matter authority record

```json
{
  "authority_record_id": "auth-HV-24017-001",
  "matter_id": "HV-24017",
  "status": "active",
  "verified_by": "user-opaque-id",
  "verified_at_utc": "2026-12-25T10:00:00Z",
  "verification_method": "matter-owner-confirmed",
  "authority_basis": "documented-public-interest-review",
  "jurisdiction": ["US-CA"],
  "purpose_code": "public-record-discrepancy-research",
  "purpose_statement": "Compare publicly available property and lease records for the named Harborview matter.",
  "subject_scope": {
    "matter_entities": ["entity-HV-24017"],
    "bulk_collection": false,
    "person_search": false,
    "sensitive_personal_data": "not-authorized"
  },
  "allowed_source_classes": ["public-government-record", "public-court-record"],
  "field_allowlist": ["record_title", "record_date", "property_identifier", "organization_name", "source_url"],
  "destination_allowlist": ["records.example.gov"],
  "network_policy": "explicit-destinations-only",
  "disclosure_policy": "none",
  "classification": "C2-controlled",
  "retention_policy_id": "H-07",
  "retention_deadline_utc": "2027-03-27T23:59:59Z",
  "legal_hold_id": "hold-HV-24017-001",
  "legal_hold_status": "active",
  "version": 3,
  "record_hash": "sha256:..."
}
```

`authority_record_id` identifies the verified record. It is not a warrant number and must not be generated to simulate legal authority. `authority_basis` describes the verified basis supplied by the matter owner. The system stores the basis and verifier; it does not make a legal determination.

The record is immutable after verification. A change creates a new version with a new hash, verifier, timestamp, and audit event. Retrieval requests reference the exact authority-record version.

### Retrieval request

```json
{
  "request_id": "req-opaque-id",
  "matter_id": "HV-24017",
  "authority_record_id": "auth-HV-24017-001",
  "actor_id": "user-opaque-id",
  "actor_role": "investigator",
  "purpose_code": "public-record-discrepancy-research",
  "purpose_statement": "Compare the Harborview property identifier in the matter against the cited public register.",
  "source_class": "public-government-record",
  "destination": "records.example.gov",
  "requested_fields": ["record_title", "record_date", "property_identifier", "organization_name", "source_url"],
  "subject_reference": "entity-HV-24017",
  "collection_mode": "single-record",
  "network_policy": "explicit-destinations-only",
  "disclosure_policy": "none",
  "requested_retention_deadline_utc": "2027-03-27T23:59:59Z",
  "idempotency_key": "idem-opaque-key"
}
```

The request is rejected when it asks for a broader source class, field set, subject scope, collection mode, destination, disclosure policy, or retention period than the authority record permits.

## Purpose codes

Purpose codes are controlled vocabulary values used for policy comparison. They do not decide whether an investigation is lawful.

- `public-record-discrepancy-research`
- `entity-resolution-lead-review`
- `fraud-aml-lead-documentation`
- `cyber-threat-observable-review`
- `malware-static-analysis`
- `mobile-artifact-static-analysis`
- `forensic-timeline-review`
- `report-citation-verification`

Each request also includes a plain-language purpose statement. The statement must identify the matter, the intended question, the source type, and the expected evidence use. Empty, generic, model-generated, or contradictory statements fail closed.

## Deterministic preflight checks

The policy engine evaluates checks in this order. It returns a structured denial at the first failed mandatory check and records all checks evaluated.

1. **Request integrity:** `request_id`, `matter_id`, `authority_record_id`, actor, purpose, source class, destination, requested fields, and idempotency key are present and schema-valid.
2. **Matter binding:** the matter exists, is not archived, and the authority record belongs to that matter.
3. **Authority status:** the exact authority-record version is active, human-verified, unexpired, and not revoked.
4. **Actor authorization:** the actor is authenticated and authorized for the matter, role, classification, and requested operation.
5. **Purpose match:** the request purpose code and statement match the authority record. A model or parser cannot rewrite either value.
6. **Source class:** the requested source class is explicitly allowlisted for the matter.
7. **Destination:** the normalized destination matches an explicit allowlist entry. Redirects, alternate hosts, link-local addresses, private addresses, cloud metadata addresses, and unlisted third-party hosts are denied.
8. **Field minimization:** every requested field is in the authority field allowlist. Sensitive personal data, credentials, authentication tokens, precise home addresses, personal phone numbers, personal email addresses, IP activity, and associate lists require a separate explicit authority entry and are denied when absent.
9. **Subject scope:** the request is limited to matter entities and approved records. Bulk person discovery, reverse contact lookup, association expansion, and unrelated household or employee searches are denied.
10. **Collection mode:** the request mode is within the approved bound. Single-record and bounded-page collection are distinct modes. Pagination, recursion, crawling, proxy rotation, CAPTCHA solving, bot-detection evasion, and rate-limit evasion are never implicit permissions.
11. **Terms and source status:** the source license, terms, permitted-use record, and retention terms are present and current. Unknown or conflicting terms fail closed.
12. **Disclosure:** the request discloses no data unless an explicit disclosure policy, destination, data-class approval, retention term, and human approval token are present.
13. **Retention:** the requested retention deadline does not exceed the authority deadline or matter policy. Active legal hold overrides ordinary expiry.
14. **Evidence readiness:** the system can preserve the original response, calculate a hash, record retrieval time, record the request and authority versions, and attach citations. If any required ledger or vault operation is unavailable, retrieval is denied.
15. **Resource limits:** the request fits configured byte, page, time, concurrency, rate, decompression, and output limits. A quota controls resource use; it does not expand authority.
16. **Adapter provenance:** if an adapter is involved, its immutable version, image or commit, configuration hash, capability, network policy, and license record are present and approved.

## Allowed retrieval result

A successful preflight returns a signed, short-lived authorization decision bound to the exact request.

```json
{
  "decision": "allow",
  "decision_id": "dec-opaque-id",
  "request_id": "req-opaque-id",
  "matter_id": "HV-24017",
  "authority_record_id": "auth-HV-24017-001",
  "authority_version": 3,
  "actor_id": "user-opaque-id",
  "purpose_code": "public-record-discrepancy-research",
  "destination": "records.example.gov",
  "field_allowlist": ["record_title", "record_date", "property_identifier", "organization_name", "source_url"],
  "expires_at_utc": "2026-12-25T10:05:00Z",
  "approval_token": "opaque-short-lived-token",
  "audit_event_id": "audit-opaque-id"
}
```

The decision permits only the exact destination, fields, matter, purpose, actor, and collection mode recorded in the decision. It cannot be reused for another matter, destination, purpose, or source class.

## Denial behavior

A denial returns no partial network result and no alternate destination. The UI shows a safe reason code, such as `AUTHORITY_MISSING`, `PURPOSE_MISMATCH`, `FIELD_NOT_ALLOWLISTED`, `DESTINATION_NOT_ALLOWLISTED`, `PERSON_SCOPE_NOT_AUTHORIZED`, `TERMS_UNVERIFIED`, `LEGAL_HOLD_STATE_UNAVAILABLE`, or `PROVENANCE_UNAVAILABLE`.

The system logs the denial without storing secrets or unnecessary personal data. The denial record contains the request hash, matter ID, actor, failed check code, policy version, timestamp, and correlation ID.

## Retrieval and evidence record

After an allowed retrieval, the system must:

1. Preserve the original response bytes separately from parsed text and analytical derivatives.
2. Calculate SHA-256 before parsing or transformation.
3. Record the final URL, redirect chain, retrieval timestamp, HTTP method, response status, content type, source citation, and destination decision.
4. Store the authority-record hash, request hash, policy version, tool version, configuration hash, and retention deadline.
5. Mark parsed fields as `derived` and unreviewed.
6. Attach warnings for missing fields, parser ambiguity, source changes, access limits, or incomplete pagination.
7. Prevent any retrieval result from directly triggering an adverse housing, benefits, employment, credit, identity, or legal decision.

## Review-state transitions

Retrieval evidence starts as `captured_unreviewed`. A reviewer may move it to `reviewed_supported`, `reviewed_conflicted`, or `reviewed_insufficient` with cited locations and a reviewer identity. Only a separate human-approved report workflow may use `reviewed_supported` material in a released report.

A correction creates a new review event and preserves the previous state. It does not overwrite the original artifact or erase the earlier reviewer decision.

## Legal-hold interaction

When `legal_hold_status` is `active`, the system preserves the original, all derivatives, provenance events, review proposals, exports, logs required for chain verification, and provider-copy records within the hold scope. Ordinary expiry cannot delete or archive them.

Hold release requires a human-verified authority record, actor authorization, scope, reason, timestamp, and approval token. Release creates an immutable ledger event. If hold state cannot be read, retrieval may be denied and no retention-sensitive output may be produced.

## Acceptance tests

1. Missing or expired authority denies before network access.
2. A valid authority for one matter cannot authorize another matter.
3. A purpose-code mismatch denies even when the destination is public.
4. A requested field outside the allowlist denies the complete request.
5. An unlisted redirect destination denies and records the redirect chain.
6. A person-search request denies when the authority allows only organization or property records.
7. Proxy rotation, CAPTCHA solving, bot-detection evasion, and rate-limit evasion are unavailable capabilities.
8. Missing source terms, retention terms, tool pin, output hash, or ledger availability denies.
9. An active legal hold prevents ordinary expiry and deletion.
10. A changed authority record invalidates previously issued decisions.
11. Every allowed retrieval has an original hash, parentless artifact record, provenance event, citation, retention deadline, and review state.
12. Parsed or matched output cannot directly create an adverse decision or released report.
13. Secrets do not appear in request logs, denial records, provenance metadata, URLs, or report text.
14. Prompt or source text cannot modify the authority, purpose, allowlist, approval state, or destination.
15. The same idempotency key cannot create duplicate retrieval side effects.
