## Identities worth memorising (A is n×n)
- $|AB| = |A||B|$, $|A^T| = |A|$, $|kA| = k^n|A|$, $|A^{-1}| = \frac1{|A|}$.
- $A\,(\text{adj}A) = |A|I$, so $A^{-1} = \frac{\text{adj}A}{|A|}$.
- $|\text{adj}A| = |A|^{n - 1}$, $\text{adj}(\text{adj}A) = |A|^{n - 2}A$, $|\text{adj}(\text{adj}A)| = |A|^{(n - 1)^2}$.
- $(AB)^{-1} = B^{-1}A^{-1}$, $(AB)^T = B^TA^T$, $\text{adj}(AB) = \text{adj}B\,\text{adj}A$.
- **Cayley–Hamilton** (2×2): $A^2 - (\text{tr}A)A + |A|I = 0$. It gives $A^{-1}$ and high powers quickly.
- A nilpotent part shortens powers: if $A = I + N$ with $N^3 = 0$, then $A^n = I + nN + \binom n2N^2$.

## Special matrices
- Symmetric: $A^T = A$. Skew-symmetric: $A^T = -A$, with zero diagonal. An odd-order skew-symmetric matrix has $|A| = 0$.
- Every square matrix is symmetric + skew-symmetric: $\frac{A + A^T}2 + \frac{A - A^T}2$.
- Orthogonal: $AA^T = I$, so $|A| = \pm1$.

<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <rect x="150" y="10" width="120" height="30" rx="6" fill="#e3efff" stroke="#1f5fbf"/><text x="176" y="30" fill="#1f5fbf">AX = B, find |A|</text>
  <line x1="190" y1="40" x2="90" y2="80" stroke="#555"/><line x1="230" y1="40" x2="330" y2="80" stroke="#555"/>
  <rect x="20" y="80" width="140" height="30" rx="6" fill="#d9f2e0" stroke="#2e7d32"/><text x="34" y="100" fill="#2e7d32">|A| ≠ 0: unique solution</text>
  <rect x="250" y="80" width="160" height="30" rx="6" fill="#fff1d6" stroke="#b26a00"/><text x="262" y="100" fill="#7a4a00">|A| = 0: check (adj A)B</text>
  <line x1="300" y1="110" x2="250" y2="140" stroke="#555"/><line x1="360" y1="110" x2="400" y2="140" stroke="#555"/>
  <text x="150" y="160" fill="#555">(adj A)B ≠ 0 → no solution</text>
  <text x="300" y="160" fill="#555">= 0 → usually infinitely many</text>
</svg>

## Linear systems
- $|A| \ne 0$: a unique solution (Cramer's rule: $x = \Delta_x/\Delta$ and so on).
- $|A| = 0$: either no solution or infinitely many. The quickest test is often row manipulation: combine two equations and compare with the third.
- A homogeneous system ($B = 0$) always has the zero solution. It has non-trivial solutions iff $|A| = 0$.

## Traps
- $|kA| = k^n|A|$, not $k|A|$.
- $AB = 0$ does not imply $A = 0$ or $B = 0$, and $AB \ne BA$ in general.
- With $|A| = 0$, $(\text{adj}A)B = 0$ is necessary for infinitely many solutions but not always sufficient. Confirm with an actual reduction.
