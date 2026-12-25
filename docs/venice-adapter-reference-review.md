# Venice adapter reference review

## Sources reviewed

- Venice API documentation index: https://docs.venice.ai/llms.txt
- Referenced repository README: https://raw.githubusercontent.com/veniceai/venice_mind_x/main/README.md
- Referenced repository agent guidance: https://raw.githubusercontent.com/veniceai/venice_mind_x/main/AGENTS.md

## Safe patterns retained

The repository documents URL screening, anti-scam output checks, prompt-injection defenses, rate limiting, backoff, model-catalog validation, and offline test-first workflows. These are treated as defensive patterns only.

## Excluded repository behavior

The repository is a public Twitter bot that polls mentions and can post replies. Its social posting, thread collection, media downloads, autonomous reply workflow, and unrestricted model cascade are not integrated into OSINT Investigations and Fraud Intelligence. No repository code was installed or executed.

## Venice API facts used

Venice documents an OpenAI-compatible API at `https://api.venice.ai/api/v1`, runtime model discovery through `GET /models`, chat completions at `/chat/completions`, web search at `/augment/search`, and web scrape at `/augment/scrape`. Search and scrape are treated as experimental upstream capabilities whose response formats may change.

## Project implementation boundary

The project uses a server-only tRPC adapter. Calls require authenticated platform access plus a short-lived HMAC-signed control-plane authorization decision. The adapter rejects missing or invalid signatures, expired decisions, broad or non-HTTPS destinations, credentials in URLs, private/link-local hosts, redirects, unlisted result domains, unlisted models, missing API configuration, and upstream rate-limit errors. Responses carry hashes and review metadata, not secrets.

The supplied API key is stored only as the managed `VENICE_API_KEY` secret. It is not copied into this file, source code, logs, fixtures, or provenance records. The HMAC secret is stored only as the managed `VENICE_CONTROL_PLANE_HMAC_SECRET` secret.
