## Core models
- Arrangements of $n$ distinct items taken $r$ at a time: $^nP_r = \frac{n!}{(n - r)!}$. Selections: $^nC_r = \frac{n!}{r!(n - r)!}$.
- With repeated items: $\frac{n!}{p!\,q!\cdots}$. Circular arrangements: $(n - 1)!$, or $\frac{(n - 1)!}{2}$ when clockwise and anticlockwise are the same (necklaces).
- **Stars and bars:** non-negative integer solutions of $x_1 + \dots + x_r = n$ number $\binom{n + r - 1}{r - 1}$; positive solutions number $\binom{n - 1}{r - 1}$.
- **Distributing distinct objects so no box is empty** (onto maps, $n$ objects to $m$ boxes): $\sum_{k}(-1)^k\binom mk(m - k)^n$.
- **Derangements:** $D_n = n!\sum_{k=0}^n\frac{(-1)^k}{k!}$ — 1, 2, 9, 44 for $n = 2$ to 5.
- **Geometry counts:** $\binom n2 - n$ diagonals of an $n$-gon, $\binom n3$ triangles from $n$ points (no three collinear).

<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="13">
  <text x="10" y="22" fill="#555">Stars and bars: a + b + c = 5 in non-negative integers</text>
  <text x="10" y="60" fill="#1f5fbf" font-size="20">★ ★ | ★ | ★ ★</text><text x="220" y="60" fill="#333">→ (2, 1, 2)</text>
  <text x="10" y="96" fill="#1f5fbf" font-size="20">| ★ ★ ★ ★ ★ |</text><text x="220" y="96" fill="#333">→ (0, 5, 0)</text>
  <text x="10" y="134" fill="#333">arrange 5 stars and 2 bars: C(7, 2) = 21 solutions</text>
</svg>

## Working habits
1. Handle the restriction first: fix the constrained positions or items, then count the rest.
2. "At least one" counts are easier as total − none.
3. Case-split when the constraint changes the count, and make sure cases don't overlap.
4. Dividing into groups: $\frac{(mn)!}{(n!)^m\,m!}$ for $m$ equal unlabelled groups; drop the $m!$ when the groups are labelled.

## Traps
- Selecting a committee (order irrelevant) versus assigning posts (order relevant).
- Identical objects into distinct boxes → stars and bars. Distinct objects into distinct boxes → $m^n$ or inclusion–exclusion.
- Numbers "formed from digits" with 0 — the leading digit cannot be 0.
