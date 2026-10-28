---
name: research-topic
description: Research a topic and produce a synthesized, cited briefing. Use when the user asks to research, investigate, gather information, do a deep dive, or "find out about" a subject. Queries BOTH Exa (semantic/neural search via the Exa MCP server) AND the built-in WebSearch, deduplicates sources, and writes a structured summary with citations. Falls back to WebSearch-only if Exa is not connected.
allowed-tools: WebSearch, WebFetch, mcp__exa__web_search_exa, mcp__exa__get_contents, mcp__exa__research_paper_search, mcp__exa__company_research
---

# Research Topic

Produce a trustworthy, **cited** briefing on a topic by combining two
complementary search engines and synthesizing the results.

- **Exa** — neural/semantic search. Best for concept-level queries, finding
  high-quality articles, papers, and pages by *meaning* rather than keywords.
- **WebSearch** (built-in) — keyword search. Best for recent news, broad
  coverage, and freshness.

Using both catches sources that either one alone would miss.

## Inputs

The topic to research is whatever the user provided as the argument or in their
message. If the topic is vague (e.g. just "AI"), ask **one** clarifying question
to scope it (angle, timeframe, depth) before searching — otherwise proceed.

## Workflow

1. **Plan queries.** From the topic, derive 2–4 distinct search queries that
   cover different angles (definition/overview, recent developments, key
   players/examples, criticisms/limitations). Don't fire the same string twice.

2. **Search with Exa (if available).** For each query, call the Exa MCP tool
   `mcp__exa__web_search_exa`. Prefer `mcp__exa__research_paper_search` for
   academic topics and `mcp__exa__company_research` for company/competitor
   topics. If a result looks central, pull full text with
   `mcp__exa__get_contents`.
   - If no Exa tool is available (server not connected), **skip this step,
     note it in the output**, and rely on WebSearch — do not fail.

3. **Search with WebSearch.** Run each query through the built-in `WebSearch`.
   Use `allowed_domains` to bias toward authoritative sources when appropriate
   (e.g. official docs, `.gov`, `.edu`, reputable outlets) and `blocked_domains`
   to drop content farms.

4. **Read selectively.** For the 3–6 most relevant/authoritative URLs across
   both engines, use `WebFetch` to extract the specific facts you need. Don't
   fetch everything — fetch what the synthesis actually depends on.

5. **Deduplicate & cross-check.** Merge results from both engines; collapse
   duplicate URLs. Where two independent sources agree, treat the claim as
   solid; where they conflict, say so explicitly rather than picking one.

6. **Synthesize.** Write the briefing in the output format below. Every
   non-obvious claim must trace to a source. Distinguish established facts from
   speculation. Note recency (when was this true?) for fast-moving topics.

## Output format

```
# Research: <topic>

**Scope:** <one line — what was and wasn't covered>
**Engines used:** Exa + WebSearch   (or "WebSearch only — Exa not connected")

## Summary
<3–6 sentence executive answer to the topic.>

## Key findings
- <finding> [n]
- <finding> [n]
...

## Nuances / disagreements
- <where sources conflict, or important caveats> [n]

## Sources
[1] <Title> — <url>
[2] <Title> — <url>
...
```

Use bracketed numbers `[n]` inline that map to the numbered Sources list.

## Rules

- **Cite or don't claim.** No source → don't state it as fact.
- **Prefer primary/authoritative sources** over aggregators and SEO spam.
- **Be honest about gaps.** If the engines returned little, say the evidence is
  thin rather than padding.
- **Respect freshness.** For news/tech/market topics, prioritize recent results
  and timestamp claims.
- **Don't over-fetch.** A handful of well-chosen `WebFetch` reads beats fetching
  every hit.

## Prerequisite: connecting Exa

This skill is best with Exa. To enable it, add the Exa MCP server (needs an Exa
API key from exa.ai):

```powershell
claude mcp add exa -- npx -y exa-mcp-server --api-key YOUR_EXA_API_KEY
```

Once connected, the `mcp__exa__*` tools become available and this skill will use
them automatically. Without it, the skill runs on WebSearch alone.
