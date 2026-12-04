## Evaluating limits
- **Standard limits** ($x \to 0$): $\frac{\sin x}x$, $\frac{\tan x}x$, $\frac{e^x - 1}x$, $\frac{\ln(1 + x)}x \to 1$; $\frac{1 - \cos x}{x^2} \to \frac12$; $\frac{a^x - 1}x \to \ln a$.
- **Series** (the fastest route for 0/0): $\sin x = x - \frac{x^3}6 + \cdots$, $\cos x = 1 - \frac{x^2}2 + \frac{x^4}{24} - \cdots$, $\tan x = x + \frac{x^3}3 + \cdots$, $e^x = 1 + x + \frac{x^2}2 + \cdots$, $\ln(1 + x) = x - \frac{x^2}2 + \cdots$.
- **$1^\infty$ form:** $\lim f^g = e^{\lim g(f - 1)}$.
- **∞/∞ with polynomials:** divide by the highest power. $\sqrt{\ }$ differences: rationalise.
- For a finite limit, the numerator must vanish to the same order as the denominator. That condition fixes unknown constants.

## Continuity and differentiability
- Continuous at $a$: $\lim_{x\to a^-}f = \lim_{x\to a^+}f = f(a)$.
- Differentiable at $a$: the left and right derivatives exist and are equal. Differentiable ⇒ continuous, but not conversely: $|x|$ has a corner at 0.
- Usual suspects: $|g(x)|$ is not differentiable where $g$ crosses zero with non-zero slope. $[g(x)]$ jumps where $g$ passes through an integer. Piecewise definitions need checking at the joins.
- A composition $g(f(x))$ can break where $f$ jumps **or** where $f$ hits a point at which $g$ jumps.

<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="20" y1="150" x2="200" y2="150" stroke="#333"/><line x1="110" y1="160" x2="110" y2="20" stroke="#333"/>
  <path d="M30 60 L110 150 L190 60" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <text x="40" y="172" fill="#1f5fbf">|x|: continuous, corner at 0</text>
  <line x1="230" y1="150" x2="410" y2="150" stroke="#333"/><line x1="320" y1="160" x2="320" y2="20" stroke="#333"/>
  <line x1="240" y1="110" x2="320" y2="110" stroke="#c62828" stroke-width="2.5"/><circle cx="320" cy="110" r="4" fill="#fff" stroke="#c62828"/>
  <line x1="320" y1="70" x2="400" y2="70" stroke="#c62828" stroke-width="2.5"/><circle cx="320" cy="70" r="4" fill="#c62828"/>
  <text x="250" y="172" fill="#c62828">jump: not continuous</text>
</svg>

## Traps
- Substituting small-angle approximations inside a difference (like $\tan x - \sin x$) loses the leading term — expand to enough orders.
- $\lim_{x\to0}\frac{\sin x°}{x} = \frac{\pi}{180}$ — degrees are not radians.
- Removable discontinuity: the limit exists but differs from (or lacks) the function value.
