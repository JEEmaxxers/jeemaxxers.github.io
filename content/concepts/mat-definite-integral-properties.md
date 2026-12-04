## The properties
- **King's rule:** $\displaystyle\int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx$. Add the two forms: if $f(x) + f(a + b - x)$ is simple, $I = \frac12\int_a^b[f(x) + f(a + b - x)]\,dx$.
- **Odd/even:** $\int_{-a}^{a}f = 0$ for odd $f$ and $2\int_0^af$ for even $f$. Split $f$ into even and odd parts when neither applies.
- **Pairing with $e^x$:** $\frac{1}{1 + e^{g(x)}} + \frac{1}{1 + e^{-g(x)}} = 1$ — so over a symmetric interval with odd $g$, the factor $\frac{1}{1 + e^{g}}$ halves the integral.
- **Periodicity:** $\int_0^{nT}f = n\int_0^Tf$, and $\int_a^{a + T}f$ is the same for every $a$.
- **Greatest integer / modulus:** split at the points where $[\,\cdot\,]$ jumps or the expression inside $|\,\cdot\,|$ changes sign.
- **Leibniz rule:** $\frac{d}{dx}\int_{u(x)}^{v(x)}f(t)\,dt = f(v)v' - f(u)u'$ — the standard tool for integral equations.
- **Limit of a sum:** $\lim_{n\to\infty}\frac1n\sum_{r=1}^{n}f\left(\frac rn\right) = \int_0^1f(x)\,dx$.

<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="30" y1="160" x2="400" y2="160" stroke="#333"/><line x1="215" y1="170" x2="215" y2="15" stroke="#333"/>
  <path d="M60 160 C 100 60, 150 40, 215 90 C 280 140, 330 120, 370 160" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <path d="M60 160 C 100 260, 150 280, 215 230" fill="none" stroke="none"/>
  <text x="70" y="182" fill="#555">a</text><text x="360" y="182" fill="#555">b</text>
  <text x="240" y="40" fill="#1f5fbf">f(x)</text>
  <line x1="120" y1="160" x2="120" y2="60" stroke="#999" stroke-dasharray="4 3"/><line x1="310" y1="160" x2="310" y2="126" stroke="#999" stroke-dasharray="4 3"/>
  <text x="100" y="176" fill="#c62828">x</text><text x="282" y="176" fill="#c62828">a + b − x</text>
  <text x="40" y="24" fill="#555">King's rule: reflecting about the midpoint (a + b)/2 keeps the area</text>
</svg>

## Area between curves
$A = \int_a^b|f(x) - g(x)|\,dx$ between their intersection points. If the curves are easier as functions of $y$, as with $x = y^2$, integrate in $y$. Sketch first to see which curve is on top.

## Traps
- King's rule needs the same limits on both sides. Don't apply it to an integral whose limits you have just changed.
- An odd function over $[-a, a]$ integrates to zero, but its **area** does not — areas need $|f|$.
- Substitution changes the limits; convert them instead of switching back to $x$.
