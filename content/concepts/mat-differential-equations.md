## The five types
1. **Variables separable:** $\frac{dy}{dx} = f(x)g(y) \Rightarrow \int\frac{dy}{g(y)} = \int f(x)\,dx$.
2. **Homogeneous:** $\frac{dy}{dx} = F\left(\frac yx\right)$. Put $y = vx$, so $v + x\frac{dv}{dx} = F(v)$, which separates.
3. **Linear:** $\frac{dy}{dx} + P(x)y = Q(x)$. The integrating factor is $e^{\int P\,dx}$, and $y\cdot\text{IF} = \int Q\cdot\text{IF}\,dx + C$.
4. **Bernoulli:** $\frac{dy}{dx} + Py = Qy^n$. Put $z = y^{1 - n}$ to make it linear.
5. **Exact combinations** — spot them and integrate at sight:
   $x\,dy + y\,dx = d(xy)$, $\frac{x\,dy - y\,dx}{x^2} = d\left(\frac yx\right)$, $\frac{x\,dx + y\,dy}{x^2 + y^2} = d\left(\frac12\ln(x^2 + y^2)\right)$.

<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <rect x="140" y="8" width="140" height="28" rx="6" fill="#e3efff" stroke="#1f5fbf"/><text x="152" y="27" fill="#1f5fbf">dy/dx = f(x, y)</text>
  <line x1="170" y1="36" x2="60" y2="70" stroke="#555"/><line x1="200" y1="36" x2="160" y2="70" stroke="#555"/>
  <line x1="220" y1="36" x2="260" y2="70" stroke="#555"/><line x1="250" y1="36" x2="360" y2="70" stroke="#555"/>
  <text x="14" y="86">separable?</text><text x="118" y="86">only y/x?</text><text x="222" y="86">y + Py = Q?</text><text x="322" y="86">has yⁿ?</text>
  <text x="14" y="112" fill="#2e7d32">integrate both</text><text x="118" y="112" fill="#2e7d32">y = vx</text>
  <text x="222" y="112" fill="#2e7d32">IF = e^{∫P}</text><text x="322" y="112" fill="#2e7d32">z = y^{1−n}</text>
  <text x="14" y="150" fill="#555">If none fits, look for x dy + y dx, x dy − y dx, … hidden in the equation.</text>
</svg>

## Setting up from words
- Growth or decay at a rate proportional to the amount: $\frac{dN}{dt} = kN$, so $N = N_0e^{kt}$.
- The order of a DE equals the number of arbitrary constants in its general solution. To form a DE from a family of curves, differentiate once per constant and eliminate them.
- Integral equations $f(x) = \dots + \int_a^xf(t)\,dt$: differentiate (Leibniz rule) to get a DE, and read the initial condition off at $x = a$.

## Traps
- Drop the integrating factor and you lose the whole method: multiply **both** sides, including $Q$.
- A constant of integration added at the end of a separable step can hide multiplicative constants — use the initial condition carefully.
- Degree is defined only when the equation is a polynomial in the derivatives.
