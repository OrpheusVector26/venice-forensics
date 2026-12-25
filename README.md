# Venice Forensics

**OSINT Investigations and Fraud Intelligence** — an evidence-first investigation workspace.

Venice Forensics is a controlled, matter-authorized platform for investigations where
authority, provenance, and human approval come before analysis. The evidence vault is
authoritative; every derivative — OCR, embeddings, graph projections, model responses,
adapter output — is explicitly labeled untrusted until a human promotes it.

## Principles

1. **Authority before analysis** — matter scope, lawful purpose, classification,
   authorization, retention, and legal hold appear before analytical content.
2. **Evidence has lineage** — originals are sealed with immutable hashes; derivatives
   carry parent hashes and review state.
3. **Adapters are controlled** — third-party OSINT tools are registry entries, disabled
   by default, enabled only per matter with authority scope and human approval.
4. **Human promotion required** — nothing becomes a finding, disclosure, or export
   without review and approval.

## Repository layout

- `docs/` — product requirements, architecture & design, repository integration
  survey and addendum, matter authorization & purpose-limitation spec, provenance
  ledger API spec, adapter reference review.
- `src/` — forensic night console UI (React + TypeScript): `Home.tsx` (matter
  workspace: overview, evidence, analysis, review) and `Governance.tsx`
  (controls and provenance chain).

## Running the console preview

```bash
npm install
npm run dev
```

The preview uses clearly marked sample data only. It does not perform live searches,
repository/runtime integration, or real-world findings.

## Status

Design and specification stage. Adapter candidates (yente, PyGraphistry, IntelOwl,
Timesketch, FLOSS, MobSF, Sherlock, RAGFlow, and others) are documented in
`docs/` as reviewed candidates — none are integrated or executed by this code.

## License

Copyright © 2026 Benjamin Aaron Clore. All rights reserved. No license is granted
to use, copy, modify, or distribute this software or documentation at this time.
