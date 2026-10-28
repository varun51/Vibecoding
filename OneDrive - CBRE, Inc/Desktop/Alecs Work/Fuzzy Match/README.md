# Fuzzy Match — EX MERCHANT De-duplication

Deterministic fuzzy matching & de-duplication of the free-text `EX MERCHANT`
column from an expense-journal export. The same real merchant is typed many
ways (`Uber` / `UBER` / `UBER   *TRIP`), across languages, with bank/card
descriptor noise. The pipeline collapses these variants into one canonical
merchant per group and assigns a 0–100 confidence score — **no LLM, no
embeddings, fully reproducible.**

> New here? Read `ONBOARDING.md` for the gentle, task-oriented intro, or
> `CLAUDE.md` for the deeper design rationale and guardrails.

## Quick start

```powershell
py fuzzy_match_merchant.py     # -> EX_MERCHANT_fuzzy_matched.xlsx
py build_ppt.py                # -> Fuzzy_Match_Explained.pptx
```

Python 3.13 via the `py` launcher. Install deps if missing:

```powershell
py -m pip install pandas rapidfuzz openpyxl python-pptx
```

## Files

| File | Purpose |
|------|---------|
| `fuzzy_match_merchant.py` | The pipeline — cleans, clusters, scores, writes the styled Excel. |
| `build_ppt.py` | Generates the beginner-friendly explainer deck. |
| `_SELECT_TOP_3000_..._202606020957.csv` | Input data (3,000 rows). Merchant text lives in the `EX MERCHANT` column. |
| `EX_MERCHANT_fuzzy_matched.xlsx` | **Output** (generated — re-run the script, never hand-edit). |

## How it works (30-second version)

1. **Normalize** — uppercase, strip Latin accents, remove `*` card noise and
   TLDs, drop long ID numbers. Turns most "fuzzy" differences into exact matches.
2. **Exact de-dup** — group identical normalized keys.
3. **Brand vs generic split** — a match is trusted only if two names share a
   real BRAND token (not a generic word like `TAXI`/`CAFE`/`HOTEL`).
4. **Similarity + best-anchor assignment** — RapidFuzz scoring; each variant
   attaches to **at most one** canonical. Non-transitive on purpose — no
   connected-components chaining (that produced a 408-row blob in an earlier version).

Main tuning knob: `SCORE_THRESHOLD` (default **88**) near the top of the script.

## Agent Teams

This project is also a sandbox for working with **agent teams** in the Claude
Code ecosystem — a coordinator agent plus multiple parallel *teammates* that
divide work, run with isolated context windows, and report conclusions back.

**Why it fits this repo.** The pipeline has naturally independent slices
(normalization, the brand/generic stoplist, scoring, the Excel export). Those
map cleanly onto separate teammates that can be audited or tuned in parallel
without stepping on each other.

**How a small team is run here:**

1. A **coordinator** breaks a task into independent pieces.
2. It **spawns teammates** (read-only or worktree-isolated), each with its own
   context and a tightly scoped tool set.
3. They run **in parallel** and coordinate via `SendMessage`.
4. The coordinator **merges** their conclusions — only results return, not raw
   file dumps.

**Example tasks for a team on this repo:**

| Teammate | Scope |
|----------|-------|
| Pipeline auditor | Verify `SCORE_THRESHOLD`, block structure, non-transitive assignment |
| Stoplist reviewer | Check the `GENERIC` set and dynamically-derived brand tokens |
| Output validator | Sanity-check `EX_MERCHANT_fuzzy_matched.xlsx` sheets and tiers |

**Config (Claude Code).** Set in `~/.claude/settings.json`:

```json
{
  "teammateMode": "in-process",
  "env": { "CLAUDE_EXPERIMENTAL_AGENT_TEAM": "1" }
}
```

`teammateMode` selects how teammates execute (`tmux` / `in-process` / `auto`;
use `in-process` on Windows, where tmux is unavailable). Changes load on the
next session restart.

**When to use a team vs. a single agent.** Reach for a team only when the work
genuinely parallelizes (broad audits, multi-file sweeps, independent reviews).
Teams consume substantially more tokens than one agent — for a linear, single
task, one agent is cheaper and simpler.

## Notes

- Use `py`, not the `python`/`python3` Windows Store shims.
- The console must be UTF-8 (the data is multilingual: JP/KR/CN/TH/ES).
- If `EX_MERCHANT_fuzzy_matched.xlsx` is open in Excel it's file-locked; the
  script falls back to a numbered name. Close Excel to write the canonical file.
