## General term
$$(x + a)^n = \sum_{r=0}^{n}\binom nrx^{n - r}a^r,\qquad T_{r + 1} = \binom nrx^{n - r}a^r$$
- **Coefficient of $x^k$:** write the power of $x$ in $T_{r + 1}$ as a function of $r$, set it equal to $k$, and solve for an integer $r$. The term independent of $x$ has power 0.
- **Middle term:** $T_{\frac n2 + 1}$ for even $n$; $T_{\frac{n + 1}2}$ and $T_{\frac{n + 3}2}$ for odd $n$.
- **Greatest term:** compare consecutive terms with $\frac{T_{r + 1}}{T_r} = \frac{n - r + 1}{r}\cdot\frac ax$.
- Terms in $(x_1 + \dots + x_k)^n$: $\binom{n + k - 1}{k - 1}$.

## Coefficient identities
- $\sum\binom nr = 2^n$. The odd-position and even-position sums are each $2^{n - 1}$.
- $\sum r\binom nr = n2^{n - 1}$ (differentiate $(1 + x)^n$ and put $x = 1$).
- $\sum\frac{1}{r + 1}\binom nr = \frac{2^{n + 1} - 1}{n + 1}$ (integrate from 0 to 1).
- $\sum\binom nr^2 = \binom{2n}n$. Vandermonde: $\sum_k\binom mk\binom n{r - k} = \binom{m + n}{r}$.
- Odd-power terms only: $\frac{(1 + x)^n - (1 - x)^n}{2}$.

<svg viewBox="0 0 420 160" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="13">
  <text x="170" y="24">1</text>
  <text x="150" y="48">1   1</text>
  <text x="130" y="72">1   2   1</text>
  <text x="110" y="96">1   3   3   1</text>
  <text x="90" y="120">1   4   6   4   1</text>
  <text x="70" y="144">1   5  10  10   5   1</text>
  <text x="270" y="72" fill="#555">each entry = sum of the</text>
  <text x="270" y="90" fill="#555">two above: C(n,r) + C(n,r−1)</text>
  <text x="270" y="108" fill="#555">= C(n+1, r)</text>
</svg>

## Traps
- $T_{r + 1}$, not $T_r$, carries $\binom nr$ — off-by-one errors are common.
- A negative second term: $(x - a)^n$ puts $(-1)^r$ in front of each term.
- For fractional or negative $n$, the expansion is infinite and valid only for $|x| < 1$.
