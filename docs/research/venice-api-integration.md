# Venice AI API integration (planned)

Venice is OpenAI-compatible. Base URL: `https://api.venice.ai/api/v1`.
Docs: https://docs.venice.ai — MCP docs search: https://docs.venice.ai/mcp

- Key comes from environment variable `VENICE_API_KEY` only. Never hardcode,
  never commit. `.env` is gitignored; see `.env.example`.
- Read model IDs from `GET /models` at runtime; do not hardcode model names.
- Web search: `POST /augment/search`; web scrape: `POST /augment/scrape`.
  Search results are untrusted derivatives: vault originals, label provenance,
  human promotion required before any finding.
- Chat: `POST /chat/completions` (OpenAI-style).

Status: client stub in `src/lib/venice.ts`, disabled unless `VENICE_API_KEY`
is set server-side. No key is stored in this repository.
