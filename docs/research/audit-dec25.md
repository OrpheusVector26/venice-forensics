# Deep audit — Dec 25, 2026 (two passes)

## Reverse engineering summary
React 19 + Vite 6 + TypeScript console. `src/Home.tsx` (matter workspace:
overview/evidence/analysis/review tabs, sample data, toast-only actions),
`src/Governance.tsx` (controls + provenance chain), wouter routing
(`/` and `/governance`), sonner toasts, lucide icons. Adapter registries are
static typed data, all `enabled:false`. No backend, no network calls from the
browser bundle, no localStorage, no dangerouslySetInnerHTML/eval.

## Pass 1 findings — fixed
1. 13 unused imports/types (Home/Governance) — removed; `noUnusedLocals` and
   `noUnusedParameters` now enforced in tsconfig.
2. Venice client stub lived in `src/lib/` where a browser import would break
   on `process.env` and risk shipping key handling client-side — moved to
   `server/venice.ts`, outside the Vite bundle.
3. `.gitignore` missed `*.tsbuildinfo` — added (`.env` already covered).

## Pass 2 findings — open
1. Bundle is 322 KB JS (95 KB gzip), mostly lucide-react icon set; acceptable
   for preview, code-split before production.
2. No tests yet. Add component tests for routing and sample-data labeling.
3. `package-lock.json` not yet committed; commit it for reproducible installs.
4. Sample identity "B. Chen" is fixture data, clearly in sample mode.
5. npm audit endpoint unavailable in build environment; run in CI.
6. CSS covers layout primitives; 182 class names, some component classes rely
   on generic panel/grid rules — visual polish pass still needed.

## Security check
No secrets in repo (grep clean; Venice key is env-only, `.env` gitignored).
No external requests from UI. All adapter candidates disabled by default.

## Incident — Dec 25, 2026 API key exposure (A2)
A live Venice admin API key was found in an uploaded research file. It was
withheld from the repo, ledger, and all commits; operator told to rotate it.
Rotation confirmation: PENDING. History secret scan: grep clean Dec 25.

## Third-node / DeepSeek R3-A addendum
Accepted: A1 npm audit nowhere (no CI yet), A3 VITE_ inlining check needed,
A5/A6 gate must be server-side, A15 empty allowlist = deny, A16 response
filtering, A18 incomparable = deny, canonical hashing pinned (sorted-key
compact UTF-8 JSON), trusted UTC clock, TOCTOU ledger-head revalidation.
Artifact A built: server/preflight/gate.ts + 14 tests passing.
