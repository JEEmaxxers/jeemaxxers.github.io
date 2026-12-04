## Relations on a set A (|A| = n)
A relation is any subset of $A\times A$, so there are $2^{n^2}$ of them.
- **Reflexive:** $(a, a) \in R$ for every $a$. Count: $2^{n^2 - n}$.
- **Symmetric:** $(a, b) \in R \Rightarrow (b, a) \in R$. Count: $2^{n(n + 1)/2}$.
- **Transitive:** $(a, b), (b, c) \in R \Rightarrow (a, c) \in R$.
- **Equivalence** = all three; its classes partition A.
- To make a relation transitive, add pairs until closed (the transitive closure). Count what was added.

## Functions $f: A \to B$ ($|A| = n$, $|B| = m$)
- All functions: $m^n$. One-one: $^mP_n$ (needs $n \le m$). Onto: $\sum_{k=0}^{m}(-1)^k\binom mk(m - k)^n$ — e.g. 4 elements onto 3 gives $81 - 48 + 3 = 36$.
- One-one ⇔ every horizontal line meets the graph at most once; strictly monotonic ⇒ one-one. Onto ⇔ range = codomain.
- Inverse exists iff $f$ is bijective. $(f\circ g)^{-1} = g^{-1}\circ f^{-1}$.
- **Even/odd:** $f(-x) = \pm f(x)$. Every function is the sum of an even and an odd part.
- **Periodic:** $\sin^nx$ and $\cos^nx$ have period $\pi$ ($n$ even) or $2\pi$ ($n$ odd); $|\sin x| + |\cos x|$ has period $\pi/2$.
- **Domain:** square roots need ≥ 0, logs need > 0 (and a base > 0, ≠ 1), denominators need ≠ 0, and $\sin^{-1}$ needs $[-1, 1]$.

<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <defs><marker id="ah-fn" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1f5fbf"/></marker></defs>
  <ellipse cx="80" cy="85" rx="45" ry="65" fill="#f3f6fb" stroke="#333"/><ellipse cx="240" cy="85" rx="45" ry="65" fill="#f3f6fb" stroke="#333"/>
  <text x="70" y="14">A</text><text x="232" y="14">B</text>
  <circle cx="80" cy="45" r="4"/><circle cx="80" cy="85" r="4"/><circle cx="80" cy="125" r="4"/>
  <circle cx="240" cy="40" r="4"/><circle cx="240" cy="75" r="4"/><circle cx="240" cy="110" r="4"/><circle cx="240" cy="140" r="4" fill="#c62828"/>
  <line x1="84" y1="45" x2="234" y2="40" stroke="#1f5fbf" marker-end="url(#ah-fn)"/>
  <line x1="84" y1="85" x2="234" y2="75" stroke="#1f5fbf" marker-end="url(#ah-fn)"/>
  <line x1="84" y1="125" x2="234" y2="110" stroke="#1f5fbf" marker-end="url(#ah-fn)"/>
  <text x="300" y="60" fill="#1f5fbf">one-one: no two arrows</text><text x="300" y="76" fill="#1f5fbf">share a target</text>
  <text x="300" y="130" fill="#c62828">not onto: an element of B</text><text x="300" y="146" fill="#c62828">is never hit</text>
</svg>

## Traps
- A relation can be symmetric and transitive without being reflexive (the empty relation, for one).
- The set $\{(a, b): 1 + ab > 0\}$ on integers is reflexive and symmetric but not transitive — test with a zero.
- "Not onto" counts = all functions − onto functions.
