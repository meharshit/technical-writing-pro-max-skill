# Worked example (voice / staccato)

## Episode

- **User asked:** Improve the README "How skills work together" blurb.  
- **Agent wrote:** `Docs work is a pipeline. The router picks the job. Research locks facts.`  
- **User feedback (quote):** "this is AI slop — 2 word full stop. write well."  
- **User intent:** Standing rule, not one page only.

## Classify

- Primary: `voice`  
- Also: `process` (humanizer should have caught it)  
- Confidence: high  
- Durable: yes ("you write like this" pattern)  
- Disposition: `encode`

## Targets

1. `docs-humanizer` — add staccato / two-word sentence stacks to catalog  
2. Optional: `readme-and-release-writer` how-to-think — connected prose for overviews  
3. Ledger entry

## Durable rule

Prefer connected prose in overview/lead sections. Do not stack telegraphic two- and three-word sentences ending in periods for rhythm.

## Counterexample test

When drafting a README overview, reject:

> Skills help. Agents load them. Writers draft pages.

Prefer connected sentences that explain relationships.

## Action card (abbreviated)

Disposition `encode` → apply humanizer catalog row + ledger → sync → verify by rewriting the bad blurb once under humanizer.

## Apply result

- Wrote humanizer catalog line + `.agents/twpm-learnings.md`  
- Will not happen again: overview blurbs will not use staccato full-stop stacks
