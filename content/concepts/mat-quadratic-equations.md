## Roots and coefficients
For $ax^2 + bx + c = 0$: $\alpha + \beta = -\frac ba$, $\alpha\beta = \frac ca$, $D = b^2 - 4ac$, $|\alpha - \beta| = \frac{\sqrt D}{|a|}$.
- Symmetric expressions: $\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta$; $\alpha^3 + \beta^3 = (\alpha + \beta)^3 - 3\alpha\beta(\alpha + \beta)$.
- Roots in a given ratio ($\beta = k\alpha$), roots differing by $d$, and roots in AP/GP all translate into equations for $\alpha + \beta$ and $\alpha\beta$.
- Cubic $ax^3 + bx^2 + cx + d$: $\sum\alpha = -\frac ba$, $\sum\alpha\beta = \frac ca$, $\alpha\beta\gamma = -\frac da$. Complex roots of a real polynomial come in conjugate pairs.
- One common root of two quadratics: $(c_1a_2 - c_2a_1)^2 = (b_1c_2 - b_2c_1)(a_1b_2 - a_2b_1)$. Both roots common: the coefficients are proportional.

## Sign and location
- $ax^2 + bx + c > 0$ for all $x$ iff $a > 0$ and $D < 0$.
- Both roots greater than $k$: $D \ge 0$, $af(k) > 0$ and $-\frac b{2a} > k$. The number $k$ lies between the roots iff $af(k) < 0$.
- Both roots in $(k_1, k_2)$: $D \ge 0$, $af(k_1) > 0$, $af(k_2) > 0$ and $k_1 < -\frac b{2a} < k_2$.
- The minimum value (for $a > 0$) is $-\frac{D}{4a}$, at $x = -\frac b{2a}$.

<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="20" y1="120" x2="400" y2="120" stroke="#333"/>
  <path d="M60 20 Q210 220 360 20" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <circle cx="126" cy="120" r="4" fill="#c62828"/><circle cx="294" cy="120" r="4" fill="#c62828"/>
  <text x="112" y="140" fill="#c62828">α</text><text x="290" y="140" fill="#c62828">β</text>
  <line x1="210" y1="120" x2="210" y2="170" stroke="#999" stroke-dasharray="3 3"/><text x="214" y="164" fill="#555">vertex −b/2a</text>
  <line x1="80" y1="40" x2="80" y2="120" stroke="#2e7d32" stroke-dasharray="3 3"/><text x="40" y="36" fill="#2e7d32">k: f(k) &gt; 0, left of both roots</text>
</svg>

## Traps
- A problem requiring "real roots" means $D \ge 0$; "distinct real roots" means $D > 0$.
- When the leading coefficient contains the parameter, check separately the case where it is zero.
- Equations with $|x|$ or $[x]$: split into cases before using the quadratic formula.
