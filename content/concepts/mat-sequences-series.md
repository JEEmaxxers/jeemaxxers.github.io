## AP and GP
- AP: $a_n = a + (n - 1)d$, $S_n = \frac n2[2a + (n - 1)d] = \frac n2(a + l)$. Three numbers in AP can be written $a - d, a, a + d$.
- GP: $a_n = ar^{n - 1}$, $S_n = a\frac{r^n - 1}{r - 1}$, $S_\infty = \frac a{1 - r}$ for $|r| < 1$. Three in GP: $\frac ar, a, ar$.
- Inserting $n$ means between $a$ and $b$: arithmetic, $d = \frac{b - a}{n + 1}$ (their sum is $n\frac{a + b}{2}$); geometric, $r = \left(\frac ba\right)^{1/(n + 1)}$.
- AM ≥ GM ≥ HM for positive numbers, with equality only when all are equal. For two numbers, $G^2 = AH$.
- If only $S_n$ is given: $a_n = S_n - S_{n - 1}$ (and $a_1 = S_1$).

## Standard sums
$$\sum k = \frac{n(n + 1)}{2},\qquad \sum k^2 = \frac{n(n + 1)(2n + 1)}{6},\qquad \sum k^3 = \left(\frac{n(n + 1)}{2}\right)^2$$
- Write the general term $T_k$ as a polynomial in $k$ and sum term by term.
- **Telescoping:** split $T_k = f(k) - f(k + 1)$, e.g. $\frac1{k(k + 1)} = \frac1k - \frac1{k + 1}$, or $\frac{k}{1 + k^2 + k^4} = \frac12\left[\frac1{k^2 - k + 1} - \frac1{k^2 + k + 1}\right]$.
- **AGP** $a + (a + d)r + (a + 2d)r^2 + \cdots$: multiply by $r$ and subtract. The infinite sum is $\frac a{1 - r} + \frac{dr}{(1 - r)^2}$.
- Alternating cubes and similar patterns: total sum minus twice the even-indexed part.

<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="13">
  <text x="10" y="24" fill="#555">Telescoping: consecutive terms cancel</text>
  <text x="10" y="60" fill="#1f5fbf">(1 − ½) + (½ − ⅓) + (⅓ − ¼) + … + (1/n − 1/(n+1))</text>
  <line x1="36" y1="52" x2="96" y2="68" stroke="#c62828"/><line x1="100" y1="52" x2="160" y2="68" stroke="#c62828"/>
  <text x="10" y="100" fill="#333">= 1 − 1/(n+1) → 1 as n → ∞</text>
  <text x="10" y="134" fill="#555">Look for T_k = f(k) − f(k+1): the sum collapses to f(1) − f(n+1).</text>
</svg>

## Traps
- $S_\infty$ exists only for $|r| < 1$.
- In "$n$ AMs between $a$ and $b$" the progression has $n + 2$ terms.
- A sequence defined by $S_n$ may fail to be an AP at the first term (if $S_n$ has a constant term).
