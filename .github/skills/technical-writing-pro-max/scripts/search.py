#!/usr/bin/env python3
"""Search Technical Writing Pro Max local rule data (stdlib only)."""

from __future__ import annotations

import argparse
import csv
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"

DOMAINS = {
    "diataxis": "diataxis.csv",
    "style": "style.csv",
    "prose": "prose.csv",
    "page_shapes": "page_shapes.csv",
    "anti_slop": "anti_slop.csv",
    "review": "review.csv",
    "research_questions": "research_questions.csv",
    "doc_types": "doc_types.csv",
    "dita": "dita.csv",
}


def tokenize(text: str) -> set[str]:
    return {t for t in re.split(r"[^a-z0-9]+", text.lower()) if len(t) > 1}


def score_row(query_tokens: set[str], row: dict[str, str]) -> float:
    blob = " ".join(row.values()).lower()
    row_tokens = tokenize(blob)
    if not query_tokens or not row_tokens:
        return 0.0
    overlap = query_tokens & row_tokens
    # Light BM25-ish: overlap count + phrase boost
    score = float(len(overlap))
    q = " ".join(sorted(query_tokens))
    if q and q in blob:
        score += 3.0
    for t in query_tokens:
        if t in row.get("id", "").lower() or t in row.get("title", "").lower():
            score += 1.5
    return score


def load_domain(domain: str) -> list[dict[str, str]]:
    if domain not in DOMAINS:
        raise SystemExit(f"Unknown domain {domain}. Choose: {', '.join(DOMAINS)}")
    path = DATA / DOMAINS[domain]
    if not path.exists():
        raise SystemExit(f"Missing data file: {path}")
    with path.open(newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def search(query: str, domain: str, limit: int) -> list[tuple[float, dict[str, str]]]:
    rows = load_domain(domain)
    tokens = tokenize(query)
    ranked = [(score_row(tokens, row), row) for row in rows]
    ranked = [item for item in ranked if item[0] > 0]
    ranked.sort(key=lambda x: x[0], reverse=True)
    return ranked[:limit]


def main() -> None:
    parser = argparse.ArgumentParser(description="TWPM local docs intelligence search")
    parser.add_argument("query", help="Search query (2–5 meaningful terms)")
    parser.add_argument(
        "--domain",
        required=True,
        choices=sorted(DOMAINS.keys()),
        help="Data domain",
    )
    parser.add_argument("-n", "--max-results", type=int, default=5)
    args = parser.parse_args()

    hits = search(args.query, args.domain, args.max_results)
    if not hits:
        print(f"No matches for {args.query!r} in domain={args.domain}")
        print("Retry once with narrower terms or another domain. Do not invent matches.")
        sys.exit(0)

    print(f"domain={args.domain} query={args.query!r} results={len(hits)}")
    for i, (score, row) in enumerate(hits, 1):
        title = row.get("title") or row.get("id") or f"row-{i}"
        print(f"\n[{i}] score={score:.1f} {title}")
        for key, value in row.items():
            if key in {"title", "id"}:
                continue
            if value:
                print(f"  {key}: {value}")


if __name__ == "__main__":
    main()
