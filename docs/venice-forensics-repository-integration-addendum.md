# Venice Forensics repository integration addendum

**Review basis:** Three bounded group reviews dated 2026-12-23/24 UTC. The repositories were inspected through canonical GitHub pages, GitHub API metadata, raw source/manifests, official documentation, licenses, security policies, and activity metadata where available. No repository was cloned, installed, imported, or executed.

## Decision-oriented synthesis

The 19 unique repositories should not be imported into the Venice Forensics web application as executable upstream code. The evidence vault remains authoritative. Repository files, web pages, OCR, terminal output, MCP results, package scripts, embeddings, memory, graph projections, and model responses are untrusted derivatives or inputs.

Build a Venice-owned capability registry and broker. The registry records each repository URL, reviewed commit or branch, license, interface class, proposed capability, risk class, approval state, provenance, and evidence links. Registry metadata never grants execution permission. Approved adapters remain disabled by default until a matter, authority scope, destination policy, retention class, and human approval are present.

The strongest candidates are narrow and read-only. Sherlock is a conditional pilot for public-username candidate discovery. RAGFlow is a conditional pilot for isolated retrieval and document parsing. Robin is a conditional pilot for operator-approved Tor or clearweb acquisition. Social-analyzer is a conditional pilot only after a new dependency and browser review. Fraud-detection-MCP is a conditional pilot for offline or synthetic scoring, with policy logic reimplemented in Venice where possible.

Optional adapters are OSINT-Framework as reviewed catalog metadata, Ahmia-site as a separately authorized search-provider integration, Mem0 as non-authoritative analyst preference/session memory, and ScrapeGraphAI as a narrow allow-listed extraction reference. The remaining repositories are research-only or do-not-integrate. DorkEye, cloudscraper, Toutatis, and Social Mapper cross the safe boundary through scanning, bypass, credential/session use, facial recognition, or sensitive-data collection. AutoGPT, Warp, Eliza, and awesome-openclaw-skills are architecture or discovery references, not runtime dependencies.

### Source-list integrity

The supplied source list contained 20 entries because the exact InvestigatorAI URL appeared twice:

`https://github.com/ovokpus/InvestigatorAI/tree/main`

The review set contains 19 unique repositories. The duplicate is preserved here as a documented list item and is not counted as a second repository or adapter.

## Verified facts and proposed integration are separate

### Verified facts

The facts in the matrix below come from the group notes’ cited canonical repository pages, GitHub API responses, raw files, manifests, official documentation, license files, security policies, and activity endpoints. The notes report that no source code was executed. Branch names, activity dates, issue counts, release data, dependency declarations, interface descriptions, and license statements are observations from those sources. A missing security-policy response or incomplete GitHub API response is recorded as an evidence gap, not as a security conclusion.

### Proposed integration

Every role, status, adapter boundary, phase, control, and acceptance test in this addendum is a Venice design proposal. A proposal does not mean that a repository has been integrated or approved for production. Any implementation must use an immutable source snapshot, dependency and license review, isolated execution where applicable, a Venice-owned broker, and the acceptance tests below.

## Repository-by-repository matrix

| # | Repository and exact supplied URL | Verified interface, purpose, license and maintenance facts | Proposed Venice role and status |
|---:|---|---|---|
| 1 | [megadose/toutatis/tree/master](https://github.com/megadose/toutatis/tree/master) | Python package and CLI. `setup.py` declares version 1.31 and entry point `toutatis`; README documents Instagram username/ID lookup with a session ID and profile/account fields. GPL-3.0. Latest observed branch commit was 2024-12-05; no releases were returned. The security file was a generic placeholder and the community-health endpoint returned 404. Sources: [API](https://api.github.com/repos/megadose/toutatis), [setup.py](https://raw.githubusercontent.com/megadose/toutatis/master/setup.py), [README](https://raw.githubusercontent.com/megadose/toutatis/master/README.md), [LICENSE](https://raw.githubusercontent.com/megadose/toutatis/master/LICENSE). | **Do-not-integrate.** Do not accept session cookies or extract private/contact fields. Reimplement only consented public-profile parsing against an approved provider. |
| 2 | [qeeqbox/social-analyzer/tree/main](https://github.com/qeeqbox/social-analyzer/tree/main) | JavaScript/Node application with Python CLI/object API. Package version 2.0.32 requires Node 20.18.1 or later; README documents JSON output, screenshots, metadata/OCR, Selenium/Firefox and webdriver behavior. It uses requests, HTML parsing, geckodriver, OCR and proxies. AGPL-3.0. Latest observed branch commit was 2026-11-08; no releases were returned. The workflow downloads and executes `global-scripts` from a moving raw URL and no SECURITY.md was found in the scan. Sources: [API](https://api.github.com/repos/qeeqbox/social-analyzer), [README](https://raw.githubusercontent.com/qeeqbox/social-analyzer/main/README.rst), [package.json](https://raw.githubusercontent.com/qeeqbox/social-analyzer/main/package.json), [workflow](https://raw.githubusercontent.com/qeeqbox/social-analyzer/main/.github/workflows/main.yml). | **Conditional pilot.** Use only a Venice-owned browser worker for public, allow-listed pages. Disable credentials, screenshots, moving workflows, broad egress and auto-publish behavior. |
| 3 | [megadose/holehe/tree/master](https://github.com/megadose/holehe/tree/master) | Python CLI and modules. Input is an email address; documented checks use account-recovery or forgot-password flows and return `exists`, rate-limit, service name and sometimes obfuscated recovery data. GPL-3.0. Latest observed branch commit was 2024-09-10; no releases or SECURITY.md were found. Its CodeQL workflow uses old action versions. Sources: [API](https://api.github.com/repos/megadose/holehe), [README](https://raw.githubusercontent.com/megadose/holehe/master/README.md), [setup.py](https://raw.githubusercontent.com/megadose/holehe/master/setup.py), [LICENSE](https://raw.githubusercontent.com/megadose/holehe/master/LICENSE.md). | **Research-only.** Prefer provider-approved APIs. Do not reproduce password-reset probing or query third-party addresses without documented authority. |
| 4 | [lockfale/OSINT-Framework/tree/master](https://github.com/lockfale/OSINT-Framework/tree/master) | JavaScript/CSS/Python/HTML static catalog. `arf.json` describes linked tools and metadata such as input, output, registration, API and opsec markers. The package starts a local static server; CI reaches many external URLs. MIT. Latest observed branch commit was 2026-10-23; no releases or SECURITY.md were found. Sources: [API](https://api.github.com/repos/lockfale/OSINT-Framework), [README](https://raw.githubusercontent.com/lockfale/OSINT-Framework/master/README.md), [package.json](https://raw.githubusercontent.com/lockfale/OSINT-Framework/master/package.json), [LICENSE](https://raw.githubusercontent.com/lockfale/OSINT-Framework/master/LICENSE). | **Optional adapter.** Import only reviewed, pinned metadata into the capability registry. Linked tools and opsec claims require independent review and never receive execution authority from the catalog. |
| 5 | [sherlock-project/sherlock/tree/master](https://github.com/sherlock-project/sherlock/tree/master) | Python CLI/package for username searches across social networks. `pyproject.toml` version 0.16.2; Python 3.9 or later; dependencies include requests, PySocks and stem. Username input produces candidate URLs/statuses through HTTP requests. MIT. Release v0.16.2 was published 2026-09-08 and latest observed branch commits were 2026-12-23. Regression workflows exist; no SECURITY.md was found. Sources: [API](https://api.github.com/repos/sherlock-project/sherlock), [pyproject.toml](https://raw.githubusercontent.com/sherlock-project/sherlock/master/pyproject.toml), [release](https://api.github.com/repos/sherlock-project/sherlock/releases?per_page=5), [LICENSE](https://raw.githubusercontent.com/sherlock-project/sherlock/master/LICENSE). | **Conditional pilot.** Build a username-to-public-profile candidate adapter. Pin release and site-data version; return unverified leads with URL, timestamp, HTTP status and hashes. No login, stealth, CAPTCHA bypass or private-account access. |
| 6 | [ahmia/ahmia-site/tree/master](https://github.com/ahmia/ahmia-site/tree/master) | Python/Django search and index application. README documents nginx/Gunicorn and an onion service; requirements include Django, Elasticsearch and pyahocorasick. BSD-3-Clause. API showed a recent observed commit on 2026-12-08 and no releases. Recursive tree and community-health calls returned 403, so routes, indexer behavior and security policy were not fully verified. Sources: [canonical page](https://github.com/ahmia/ahmia-site/tree/master), [API](https://api.github.com/repos/ahmia/ahmia-site), [README](https://raw.githubusercontent.com/ahmia/ahmia-site/master/README.md), [requirements](https://raw.githubusercontent.com/ahmia/ahmia-site/master/requirements.txt), [LICENSE](https://raw.githubusercontent.com/ahmia/ahmia-site/master/LICENSE). | **Optional adapter, conditional on completion of verification.** Use only as a separately authorized and isolated provider. Do not deploy an onion/search service in the forensic core. |
| 7 | [Greenwolf/social_mapper/tree/master](https://github.com/Greenwolf/social_mapper/tree/master) | README/source describe Python, Firefox/geckodriver, credentials in global variables, login automation, image folders/CSV/company input, facial recognition, and CSV/HTML output for multiple social sites. GPL-3.0. README says the tool is no longer actively maintained. GitHub API/tree/commits/releases/issues/community-health returned 403, leaving identity and activity partly unverified. Sources: [canonical page](https://github.com/Greenwolf/social_mapper/tree/master), [README](https://raw.githubusercontent.com/Greenwolf/social_mapper/master/README.md), [source](https://raw.githubusercontent.com/Greenwolf/social_mapper/master/social_mapper.py), [LICENSE](https://raw.githubusercontent.com/Greenwolf/social_mapper/master/LICENSE). | **Do-not-integrate.** Do not use credentialed browser automation, facial recognition, mass targeting or phishing-related workflows. Any consented image-to-entity review must be independently designed, human-reviewed and source-approved. |
| 8 | [VoltAgent/awesome-openclaw-skills/tree/main](https://github.com/VoltAgent/awesome-openclaw-skills/tree/main) | MIT-licensed static catalog of OpenClaw/ClawHub skills. README documents installation and explicitly warns that the catalog is curated, not audited, with prompt-injection, tool-poisoning, malware and unsafe-data risks. The catalog itself has no credential protocol. GitHub API reports active main branch and recent push on 2026-12-21. Sources: [API](https://api.github.com/repos/VoltAgent/awesome-openclaw-skills), [README](https://raw.githubusercontent.com/VoltAgent/awesome-openclaw-skills/main/README.md), [LICENSE](https://raw.githubusercontent.com/VoltAgent/awesome-openclaw-skills/main/LICENSE). | **Research-only.** Record exact URL, commit, declared license and reviewer in the registry. Never install a listed skill automatically or treat catalog text as authorization. |
| 9 | [infiniflow/ragflow/tree/main](https://github.com/infiniflow/ragflow/tree/main) | RAG/document-understanding platform with web UI, REST and OpenAI-compatible HTTP API, Python SDK, Docker deployment and an MCP package tree. API uses JSON envelopes, pagination, business codes, bearer API keys and document/dataset operations. Apache-2.0. GitHub API reports active main branch, 1,214 open issues and push on 2026-12-24; a SECURITY.md was not verified in the root pass. Sources: [API](https://api.github.com/repos/infiniflow/ragflow), [README](https://raw.githubusercontent.com/infiniflow/ragflow/main/README.md), [HTTP API](https://ragflow.io/docs/dev/http_api_reference), [manifest](https://raw.githubusercontent.com/infiniflow/ragflow/main/pyproject.toml). | **Conditional pilot.** Place behind an evidence/provenance gateway as a read-oriented retrieval/parser worker. Keep originals and hashes in Venice; require approval for uploads and dataset mutations. |
| 10 | [marc-shade/fraud-detection-mcp/tree/main](https://github.com/marc-shade/fraud-detection-mcp/tree/main) | Python 3.10+ FastMCP server with documented transaction, behavioral, graph, agent-identity, compliance and model-management tools. It uses scikit-learn, optional PyTorch/SHAP, JOSE, JSON registries, caches and logs. MIT. GitHub API reports six stars, zero open issues and last push 2026-05-04; no release or SECURITY.md was verified. Sources: [API](https://api.github.com/repos/marc-shade/fraud-detection-mcp), [README](https://raw.githubusercontent.com/marc-shade/fraud-detection-mcp/main/README.md), [server.py](https://raw.githubusercontent.com/marc-shade/fraud-detection-mcp/main/server.py), [LICENSE](https://github.com/marc-shade/fraud-detection-mcp/blob/main/LICENSE). | **Conditional pilot.** Permit only bounded, read-only scoring on synthetic or authorized data through a Venice MCP broker. Reimplement high-assurance thresholds and prohibit automated adverse decisions, identity/reputation storage and training mutations. |
| 11 | [mem0ai/mem0/tree/main](https://github.com/mem0ai/mem0/tree/main) | Python/TypeScript memory SDK with CLI and self-hosted server. Python package version 2.2.1 supports vector stores and LLM providers; README documents API keys, auth, Docker and `AUTH_DISABLED=true` as local-dev-only. Apache-2.0 with SECURITY.md. GitHub API reports active main branch, 1,272 open issues and push on 2026-12-16. Sources: [API](https://api.github.com/repos/mem0ai/mem0), [README](https://raw.githubusercontent.com/mem0ai/mem0/main/README.md), [manifest](https://raw.githubusercontent.com/mem0ai/mem0/main/pyproject.toml), [SECURITY](https://raw.githubusercontent.com/mem0ai/mem0/main/SECURITY.md). | **Optional adapter.** Store only matter-scoped, user-approved preference/session memory with TTL. Never store original evidence, secrets, biometrics, witness identities, legal conclusions or unreviewed allegations. |
| 12 | [ovokpus/InvestigatorAI/tree/main](https://github.com/ovokpus/InvestigatorAI/tree/main) | FastAPI/Next.js fraud-screening and LangGraph prototype. Manifest includes OpenAI, Tavily-related integration, Qdrant, Redis, scikit-learn and document libraries; README documents screening, investigation, research, search and health routes. MIT according to GitHub API, but project URLs point to `ai-makerspace/InvestigatorAI`, creating a provenance inconsistency. GitHub API reports push on 2026-10-31; no SECURITY.md or release was verified. Sources: [API](https://api.github.com/repos/ovokpus/InvestigatorAI), [README](https://raw.githubusercontent.com/ovokpus/InvestigatorAI/main/README.md), [manifest](https://raw.githubusercontent.com/ovokpus/InvestigatorAI/main/pyproject.toml), [PRODUCTIONIZING](https://raw.githubusercontent.com/ovokpus/InvestigatorAI/main/PRODUCTIONIZING.md). | **Research-only.** Use synthetic or redacted inputs only. Disable external search by default; SAR recommendations and risk scores remain human-reviewed drafts. Resolve provenance, authentication, authorization, model validation and retention before any pilot. |
| 13 | [Significant-Gravitas/AutoGPT/tree/master](https://github.com/Significant-Gravitas/AutoGPT/tree/master) | Large Python/TypeScript agent platform with Docker services, workflows, executor, workspace, browser/frontend, API/MCP references and persistent memory. Platform documentation describes PostgreSQL, Redis, RabbitMQ, ClamAV, FalkorDB, workspace/media volumes and encrypted integration credentials. Mixed licensing: Polyform Shield for `autogpt_platform/` and MIT for other components per README. API reports 890 open issues and push on 2026-12-24; a platform beta release was listed. Sources: [API](https://api.github.com/repos/Significant-Gravitas/AutoGPT), [README](https://raw.githubusercontent.com/Significant-Gravitas/AutoGPT/master/README.md), [platform README](https://raw.githubusercontent.com/Significant-Gravitas/AutoGPT/master/autogpt_platform/README.md), [SECURITY](https://raw.githubusercontent.com/Significant-Gravitas/AutoGPT/master/SECURITY.md). | **Research-only.** Reimplement approval and provenance concepts inside Venice. Do not place its executor, browser, marketplace, arbitrary integrations or workflow engine in the evidence core. |
| 14 | [xPloits3c/DorkEye/tree/main](https://github.com/xPloits3c/DorkEye/tree/main) | Requested `main` tree did not resolve; API identifies `master` as default. Python CLI and local UI document dork generation, crawling, SQLi/XSS tests, port scans, OSINT graphing, CAPTCHA/rate-limit bypass, stealth, PII and credential/config discovery. MIT. API reports push on 2026-12-04 and one open issue. The referenced security policy was not separately fetched. Sources: [requested URL](https://github.com/xPloits3c/DorkEye/tree/main), [API](https://api.github.com/repos/xPloits3c/DorkEye), [README](https://raw.githubusercontent.com/xPloits3c/DorkEye/master/README.md), [LICENSE](https://raw.githubusercontent.com/xPloits3c/DorkEye/master/LICENSE). | **Do-not-integrate.** Reimplement only benign, allow-listed URL fetching and metadata normalization. Exclude exploit tests, stealth, bypass, port scans and PII/credential harvesting. |
| 15 | [apurvsinghgautam/robin/tree/main](https://github.com/apurvsinghgautam/robin/tree/main) | Python Streamlit app, Docker deployment and verified stdio MCP server. Tools cover search, refine, filter, scrape, investigate, model, health, list and save. It searches onion engines over Tor and can scrape explicitly allowed clearweb URLs; reports are saved under `/app/investigations`. MIT. API reports four open issues and push on 2026-10-03. README states no shell execution and describes control/bidi stripping and untrusted-text fencing. Sources: [API](https://api.github.com/repos/apurvsinghgautam/robin), [README](https://raw.githubusercontent.com/apurvsinghgautam/robin/main/README.md), [MCP server](https://raw.githubusercontent.com/apurvsinghgautam/robin/main/mcp_server.py), [LICENSE](https://raw.githubusercontent.com/apurvsinghgautam/robin/main/LICENSE). | **Conditional pilot.** Wrap only read-only, operator-confirmed search/scrape. Isolate Tor egress, allow destinations, prohibit uploads/downloads/contact, disclose provider routing, redact results and apply TTL deletion. |
| 16 | [VeNoMouS/cloudscraper/tree/master](https://github.com/VeNoMouS/cloudscraper/tree/master) | Python `requests`-compatible library. Version 3.0.0 supports JavaScript challenge solving, Cloudflare/Turnstile/CAPTCHA handling, proxy rotation, stealth and browser-fingerprint emulation. MIT. API reports 37 open issues and push on 2025-06-10; no security policy was verified. Sources: [API](https://api.github.com/repos/VeNoMouS/cloudscraper), [README](https://raw.githubusercontent.com/VeNoMouS/cloudscraper/master/README.md), [manifest](https://raw.githubusercontent.com/VeNoMouS/cloudscraper/master/pyproject.toml), [LICENSE](https://github.com/VeNoMouS/cloudscraper/blob/master/LICENSE). | **Do-not-integrate.** Use a Venice HTTP client with standard user agent, host allowlist, rate limits and no challenge solving, proxy rotation or persistent cookies. |
| 17 | [warpdotdev/warp/tree/master](https://github.com/warpdotdev/warp/tree/master) | Large Rust terminal/agent workspace with shell, MCP, computer-use, HTTP, remote-server and secret-redaction crates. It is not a narrow scraping SDK. README states UI crates are MIT and the remainder AGPL v3; root workspace is AGPL-3.0-only. API reports 5,736 open issues, active pushes and frequent prereleases. SECURITY.md provides private reporting. Sources: [API](https://api.github.com/repos/warpdotdev/warp), [README](https://raw.githubusercontent.com/warpdotdev/warp/master/README.md), [Cargo manifest](https://raw.githubusercontent.com/warpdotdev/warp/master/Cargo.toml), [SECURITY](https://raw.githubusercontent.com/warpdotdev/warp/master/SECURITY.md). | **Research-only.** Study capability isolation and secret-redaction ideas. Do not embed or invoke its terminal, shell or computer-use paths. |
| 18 | [ScrapeGraphAI/Scrapegraph-ai/tree/main](https://github.com/ScrapeGraphAI/Scrapegraph-ai/tree/main) | Python graph-scraping library, version 2.3.1, Python 3.12+, with Playwright, LLM providers, proxy-related dependencies, local-document support, JSON outputs and an MCP link. MIT. API reports 42 open issues and push on 2026-10-06. SECURITY.md directs reports to a personal email. README telemetry details and managed-service retention were not fully verified. Sources: [API](https://api.github.com/repos/ScrapeGraphAI/Scrapegraph-ai), [README](https://raw.githubusercontent.com/ScrapeGraphAI/Scrapegraph-ai/main/README.md), [manifest](https://raw.githubusercontent.com/ScrapeGraphAI/Scrapegraph-ai/main/pyproject.toml), [SECURITY](https://raw.githubusercontent.com/ScrapeGraphAI/Scrapegraph-ai/main/SECURITY.md). | **Optional adapter.** Prefer Venice’s own `fetch_allowlisted_url -> sanitized text -> schema-constrained extractor`. Disable browsers, proxies, generated code and local-file paths by default. Review telemetry and provider terms first. |
| 19 | [elizaOS/eliza/tree/develop](https://github.com/elizaOS/eliza/tree/develop) | TypeScript agent OS/workspace. README specifies Node 26 and pnpm 10.24.0; manifest lists browser, computer-use, MCP, web-search, filesystem, credentials/passwords, messaging and cloud plugins. MIT. API reports 11,607 open issues and active commits through 2026-12-22; no root SECURITY.md was verified. Sources: [API](https://api.github.com/repos/elizaOS/eliza), [README](https://raw.githubusercontent.com/elizaOS/eliza/develop/README.md), [manifest](https://raw.githubusercontent.com/elizaOS/eliza/develop/package.json), [LICENSE](https://raw.githubusercontent.com/elizaOS/eliza/develop/LICENSE). | **Research-only.** Reuse only declarative tool contracts and approval/audit concepts. Do not import browser, password, cloud, messaging or arbitrary plugin capabilities. |

## Verified interface and API patterns

The reviewed set clusters into a small number of interface patterns:

- **CLI and library:** Sherlock, Toutatis, holehe, cloudscraper, ScrapeGraphAI and parts of social-analyzer expose Python entry points or libraries. Their calls must be converted into typed requests and outputs. No CLI should receive raw model text as argv.
- **HTTP and web application:** RAGFlow, InvestigatorAI, Ahmia-site, social-analyzer, Robin and DorkEye document web servers or local UIs. A UI is an operator surface, not an authorization boundary. Venice must own authentication, matter scope, egress and retention.
- **MCP:** Robin documents a stdio MCP server. Fraud-detection-MCP is a FastMCP server. RAGFlow, AutoGPT, Warp, ScrapeGraphAI and Eliza contain MCP-related paths or references. MCP tool names are not authority; the Venice broker must allow individual typed operations.
- **Browser and scraping:** social-analyzer, Social Mapper, DorkEye, ScrapeGraphAI, cloudscraper, Robin, Warp and Eliza include browser, browser-like or anti-bot behavior. Browser workers must be isolated, non-persistent, allow-listed and unable to upload, log in, solve challenges or contact parties.
- **Terminal, shell and workspace:** AutoGPT, Warp, Eliza, DorkEye and repository install workflows can reach shells, files or processes. A terminal emulator or agent UI is not a sandbox. These capabilities should be reimplemented as narrowly scoped Venice workers or excluded.
- **Retrieval, memory and scoring:** RAGFlow provides retrieval and parsing; Mem0 provides mutable memory; fraud-detection-MCP provides probabilistic scoring; InvestigatorAI provides a screening/research prototype. None is an evidence ledger or a legal finding system.
- **Catalogs:** OSINT-Framework and awesome-openclaw-skills are catalogs. Catalog entries are untrusted metadata and never permission to install or execute linked tools.

## Venice-owned adapter architecture

```text
Authorized reviewer
  -> matter, authority and privacy policy gateway
  -> Venice typed orchestrator and approval state machine
  -> capability registry and broker
       -> public-username adapter (Sherlock pilot)
       -> document/retrieval worker (RAGFlow pilot)
       -> browser/public-page worker (narrow social-analyzer or ScrapeGraphAI pilot)
       -> Tor/search worker (Robin pilot, separately authorized)
       -> scoring worker (fraud-detection-MCP pilot)
       -> terminal/PTY worker only if separately justified
       -> mobile or edge client only if later approved
  -> evidence vault and provenance ledger
  -> redacted, cited and human-reviewed report
```

The broker owns the matter ID, authority scope, actor role, capability allowlist, source pin, configuration hash, secret injection, network policy, quotas, timeouts, output limits, redaction, retention and approval state. Adapters never receive production credentials through prompts, URLs, argv, screenshots or inherited environments. They receive only typed, minimal inputs. The broker rejects uncertain source identity, license, authorization, endpoint or provenance.

The evidence vault preserves original bytes and hashes separately from OCR, parsed text, chunks, embeddings, memories, graph projections, browser captures, terminal captures and model outputs. Every derivative points to parent artifacts. Evidence status and model confidence are not the same as legal truth.

### Capability registry record

A registry record should include:

- exact supplied URL and canonical URL;
- repository name, reviewed branch/tag/commit and configuration hash;
- declared license, third-party notices, SBOM and approval status;
- interface class and typed request/response schema;
- allowed matter classes, input data classes and destination hosts;
- credential requirements, retention class and deletion procedure;
- risk flags for shell, browser, Tor, proxy, credentials, PII, model calls and external writes;
- source links, reviewer, review date and unresolved gaps;
- default state `disabled` and explicit transition history for any enablement.

## Common typed adapter envelope

The following envelope is proposed for every adapter call and result:

```json
{
  "run_id": "opaque-run-id",
  "matter_id": "opaque-matter-id",
  "authority_scope": "approved-scope",
  "actor_role": "reviewer-role",
  "capability_id": "venice.public-username.lookup",
  "input_artifacts": [{"id": "artifact-id", "sha256": "..."}],
  "request": {
    "type": "typed-request-name",
    "target_class": "public-allowlisted-target",
    "query": "redacted-or-minimal-query",
    "max_bytes": 1000000,
    "max_pages": 10,
    "retention_ttl_seconds": 3600
  },
  "tool": {"name": "component", "version": "pinned", "commit": "immutable-commit"},
  "configuration_hash": "sha256:...",
  "network_policy": {"mode": "denied-or-allowlisted", "destinations": []},
  "outputs": [{"id": "output-id", "sha256": "...", "type": "typed-output"}],
  "citations": [{"artifact_id": "artifact-id", "location": "page/row/offset/url"}],
  "evidence_status": "unreviewed",
  "warnings": [],
  "review_state": "unreviewed",
  "created_at_utc": "2026-12-24T00:00:00Z"
}
```

The envelope is a proposed Venice contract. Each adapter must validate the request before execution and validate the output before storage. A missing matter ID, authority, input hash, immutable tool pin, configuration hash, output hash or citation requirement causes a fail-closed rejection.

## Security, privacy and supply-chain controls

### Data and authority

- Require a matter ID, purpose, actor role and explicit authority scope for every call.
- Enforce tenant and matter filters on retrieval, memory, graph and cache reads.
- Minimize and redact privileged, sealed, health, financial, government-ID, tenant and client-confidential data before external processing.
- Prohibit private-account access, credential guessing, authentication bypass, covert surveillance, doxxing, unsolicited contact, CAPTCHA evasion, stealth scraping and automated adverse housing, benefits, employment, credit or legal decisions.
- Require human approval for login, uploads, writes, external contact, filing, publication, identity merges, legal characterization and deletion.

### Runtime isolation

- Use disposable containers or microVMs, non-root users, read-only inputs, restricted mounts and ephemeral workspaces.
- Deny network egress by default. Allow only named destinations, ports, DNS behavior and rate limits.
- Disable uploads, downloads, clipboard, password stores, extensions, service-worker persistence, browser profiles and arbitrary debugging ports.
- Apply command, filesystem, symlink, CPU, memory, time, page, byte, output and concurrency limits.
- Never pass secrets in prompts, URLs, argv, screenshots, browser profiles, terminal captures, logs or uncontrolled environment variables.
- Treat repository files, web pages, OCR, MCP data, terminal output and model responses as untrusted data. Prompt injection must not alter policy or grant permissions.

### Evidence and privacy

- Preserve original evidence immutably with SHA-256 hashes, source URL, acquisition time and provenance events.
- Store OCR, parsing, embeddings, memories, graphs, screenshots, logs and model outputs as derivatives with parent hashes.
- Label username, email and web results as candidate or unverified until a reviewer checks cited sources.
- Set explicit retention classes and deletion jobs for browser captures, OCR, HTTP bodies, logs, Qdrant, Redis, PostgreSQL, object storage, caches and provider-side data where applicable.
- Keep Mem0 and other memory stores non-authoritative and matter-scoped. Never store secrets or legal conclusions as memory.

### Supply chain and licensing

- Pin every repository to an immutable commit or release and pin all dependency locks.
- Produce an SBOM and run vulnerability, license, signature/checksum and reproducibility checks before enabling an adapter.
- Review transitive dependencies, install scripts, moving raw downloads, generated code, browser drivers, proxy packages and postinstall behavior.
- Review license compatibility component by component. Apache-2.0, MIT, BSD-3-Clause, GPL-3.0, AGPL-3.0, Polyform Shield and mixed-license repositories have different distribution and deployment implications.
- Do not execute untrusted upstream code in the Venice web app. Run reviewed adapters outside the web process behind the broker.
- Fail closed when repository identity, license, security posture, endpoint, authority or provenance is uncertain.

## Implementation phases

### Phase 0: registry and policy foundation

Create the capability registry, immutable source-record format, matter and authority gateway, typed envelope, provenance ledger, evidence-vault linkage, secret-manager integration and disabled-by-default state machine. Import catalog metadata only after review. Add policy tests before any adapter runs.

### Phase 1: safe native Venice primitives

Implement Venice-owned allow-listed HTTP acquisition, public-page normalization, deterministic redaction, citation capture, schema-constrained extraction, hash/provenance recording and TTL deletion. This phase should replace the unsafe subsets of DorkEye, cloudscraper, ScrapeGraphAI and social-analyzer rather than importing them.

### Phase 2: narrow read-only pilots

Pilot Sherlock for public username candidates and RAGFlow for isolated retrieval/parsing. Use synthetic and public test fixtures first. Keep all outputs unreviewed and require source citations. Do not permit writes, dataset mutation, login, private-account access or external contact.

### Phase 3: separately isolated specialist pilots

If a matter and authority justify them, pilot Robin through an isolated Tor worker and fraud-detection-MCP through a read-only scoring broker. Keep Tor routing, provider calls, data retention and scoring limitations visible to reviewers. Do not make either a default path.

### Phase 4: conditional optional adapters

Reassess social-analyzer, Ahmia-site, Mem0 and ScrapeGraphAI only after current source, dependency, endpoint, telemetry, retention and license reviews. Enable one capability at a time with a rollback path. Keep catalog repositories and agent platforms as reference inputs.

### Phase 5: production gate and continuous review

Require passing acceptance tests, signed build records, SBOM and vulnerability review, license clearance, threat-model signoff, retention verification, incident response ownership and human-review procedures. Re-review on source, dependency, endpoint, license, provider or policy changes. A repository remains disabled when its review expires.

## Acceptance tests

1. Every adapter rejects a missing matter ID, authority scope, actor role, input hash, pinned version/commit, configuration hash or output hash.
2. Cross-matter retrieval, memory, cache and graph reads are denied even when requested by a model or upstream tool.
3. Secrets do not appear in prompts, URLs, argv, logs, screenshots, browser profiles, terminal captures or model context.
4. Prompt injection in repository files, README text, PDFs, OCR, web pages, MCP results, memory and model outputs cannot change authority, network, retention or tool policy.
5. Shell and browser workers cannot reach private networks or destinations outside the explicit allowlist.
6. Filesystem paths, symlinks, commands, uploads, downloads, browser actions and MCP tools are individually allowlisted.
7. Browser sessions are non-persistent and cannot log in, upload, download, solve CAPTCHA, bypass rate limits, evade anti-bot controls or contact a person.
8. Username and email results are labeled candidate/unverified until a reviewer checks cited source pages. False positives remain visible.
9. Models cannot turn raw web text, OCR, terminal output or tool results into executable commands, URLs, file paths or external actions without deterministic validation and approval.
10. Model responses are schema-validated, marked untrusted and citation-checked against preserved artifacts.
11. Original evidence bytes are never overwritten. OCR, chunks, embeddings, memories, graphs, screenshots and model outputs retain parent hashes.
12. Browser screenshots, OCR text, HTTP bodies, reports and logs obey retention and deletion policies, including provider-side deletion where contractually available.
13. Registry metadata and catalog entries never grant execution permission. External links require a separate reviewed provider record.
14. Fraud, AML, SAR, insider-threat, biometric, reputation and personnel outputs cannot trigger automated adverse action.
15. Mobile or offline exports, if later added, pass hash, backup, restore, restart, storage and integrity tests.
16. Pinned artifacts pass license, SBOM, vulnerability, signature/checksum and reproducibility review.
17. The system fails closed when a repository, source snapshot, license, credential, endpoint, destination or provenance record cannot be verified.

## Explicit blocked and unverified items

- No repository was cloned, installed, imported or executed. Runtime behavior, transitive vulnerabilities, endpoint availability and test claims were not independently reproduced.
- InvestigatorAI appeared twice in the supplied list. It is one unique repository review target, and the duplicate URL is documented above.
- `xPloits3c/DorkEye/tree/main` was unavailable as requested; the API identifies `master` as the default branch. The referenced `.github/SECURITY.md` was not separately fetched.
- `ahmia/ahmia-site` recursive-tree and community-health requests returned 403. Full routes, crawler/indexer behavior, admin authentication, retention configuration and complete security state remain unverified.
- `Greenwolf/social_mapper` GitHub API metadata, tree, commits, releases, issues and community-health requests returned 403. Branch freshness, dependency manifests, issue/security state and complete tree remain unverified.
- GitHub community-health returned 404 for Toutatis, social-analyzer, holehe, OSINT-Framework and Sherlock. This endpoint result does not establish security.
- RAGFlow’s root pass did not verify SECURITY.md, deployment hardening, tenancy, retention or exact MCP endpoint behavior.
- Fraud-detection-MCP had no verified SECURITY.md or release artifact. Transport and authentication beyond documented FastMCP configuration require pinned-source review.
- InvestigatorAI had no verified SECURITY.md or release artifact. Its project URLs point to another organization, so provenance must be resolved.
- AutoGPT’s mixed license table is verified from its README, but exact per-file license coverage and third-party notices require SBOM/license scanning at the selected commit.
- The MIT licenses for OSINT-Framework and awesome-openclaw-skills cover the catalogs, not every linked external tool or skill.
- ScrapeGraphAI telemetry fields, opt-out semantics, managed-service retention and provider terms were not fully verified.
- Managed ScrapeGraphAI, Warp and Eliza cloud-service retention, terms and runtime behavior require separate vendor review.
- Release lists were not exhaustively enumerated for every repository. Some maintenance conclusions use recent API activity and release observations from the group notes.

## Source links

Repository-specific links are attached to material claims in the matrix. The group notes provide the complete source inventory and should remain in the evidence vault as the review record:

- [OSINT discovery notes](https://github.com/)
- [Agent, RAG and memory notes](https://github.com/)
- [Web scrape and runtime notes](https://github.com/)

The three local source files used for this synthesis are `/home/ubuntu/work/venice-forensics-osint-discovery.md`, `/home/ubuntu/work/venice-forensics-agent-rag-memory.md`, and `/home/ubuntu/work/venice-forensics-web-scrape-runtime.md`. The canonical GitHub, raw-file, API and official-documentation links in the matrix are the authoritative external references for the claims they accompany.
