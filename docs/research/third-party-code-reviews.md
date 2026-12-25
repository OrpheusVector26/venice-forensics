# Third-party code reviews (extracted Dec 25, 2026)

## andrewcampi/thatsthem
Unofficial That's Them people-search scraper: cloudscraper + BeautifulSoup +
rotating free proxies, bot-detection evasion. Extracts name, age/birthday,
residence, home facts, previous addresses.
**Disposition: research-only, do not integrate.** People-search scraping with
proxy rotation and evasion conflicts with matter authorization, purpose
limitation, and provider terms. Any people-data capability must use a lawful,
contracted source with authority checks.

## coderamp-labs/gitingest
Repository-to-text ingestion (clone, ignore patterns, format for LLM context),
FastAPI server + CLI, tests. Useful pattern for evidence intake of code
artifacts: pinned commit, ignore rules, provenance-labeled derivative text.
**Disposition: conditional candidate** for isolated, read-only code-artifact
ingestion after license/security review. Not integrated.

## Termux Mind notes
Operator notes on Termux terminal doctrine: proot-distro, tmux bridge,
Termux:X11, VirGL GPU acceleration paths (Adreno Turnip vs Mali VirGL/ANGLE),
phone-only operation limits. Relevant to PRIMORDIUM phone deployment.
**Disposition: operator reference**, summarized here; full notes held by operator.

## Proxy list
An operator-supplied proxy IP list was reviewed and **not published** to this
public repository. Proxy rotation for evasion is out of scope for this platform.
