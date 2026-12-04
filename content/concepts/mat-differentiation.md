## Standard derivatives
$\frac{d}{dx}x^n = nx^{n - 1}$, $\frac{d}{dx}e^x = e^x$, $\frac{d}{dx}a^x = a^x\ln a$, $\frac{d}{dx}\ln x = \frac1x$.
$\frac{d}{dx}\sin x = \cos x$, $\frac{d}{dx}\tan x = \sec^2x$, $\frac{d}{dx}\sec x = \sec x\tan x$ (cos, cot and cosec take a minus sign).
$\frac{d}{dx}\sin^{-1}x = \frac1{\sqrt{1 - x^2}}$, $\frac{d}{dx}\tan^{-1}x = \frac1{1 + x^2}$, $\frac{d}{dx}\sec^{-1}x = \frac1{|x|\sqrt{x^2 - 1}}$.

## Rules and techniques
- Product, quotient and chain rules: $(uv)' = u'v + uv'$, $\left(\frac uv\right)' = \frac{u'v - uv'}{v^2}$, $\frac{dy}{dx} = \frac{dy}{du}\frac{du}{dx}$.
- **Implicit:** differentiate both sides with respect to $x$, treating $y$ as $y(x)$, then solve for $y'$.
- **Parametric:** $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ and $\frac{d^2y}{dx^2} = \frac{d}{dt}\left(\frac{dy}{dx}\right)\Big/\frac{dx}{dt}$.
- **Logarithmic:** for $y = u^v$, $\frac{y'}{y} = v'\ln u + \frac{vu'}{u}$.
- **Inverse-trig simplification:** substitute $x = \tan\theta$, $\sin\theta$ or $\cos\theta$ so that expressions like $\tan^{-1}\frac{2x}{1 - x^2}$ become $2\tan^{-1}x$ — then differentiate (mind the interval).
- **Functional equations:** with $f(x + y) = f(x) + f(y)$ or $f\left(\frac{x + y}{3}\right) = \frac{f(x) + f(y)}{3}$, put $x = y = 0$, then differentiate or use the definition $f'(x) = \lim_{h\to0}\frac{f(x + h) - f(x)}{h}$.
- **Leibniz rule:** $\frac{d}{dx}\int_{a(x)}^{b(x)}f(t)\,dt = f(b)b' - f(a)a'$.

<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <text x="10" y="22" fill="#555">Chain rule as a pipeline</text>
  <rect x="10" y="40" width="80" height="34" rx="6" fill="#e3efff" stroke="#1f5fbf"/><text x="42" y="62" fill="#1f5fbf">x</text>
  <rect x="150" y="40" width="100" height="34" rx="6" fill="#e3efff" stroke="#1f5fbf"/><text x="170" y="62" fill="#1f5fbf">u = g(x)</text>
  <rect x="310" y="40" width="100" height="34" rx="6" fill="#e3efff" stroke="#1f5fbf"/><text x="330" y="62" fill="#1f5fbf">y = f(u)</text>
  <line x1="90" y1="57" x2="150" y2="57" stroke="#555"/><line x1="250" y1="57" x2="310" y2="57" stroke="#555"/>
  <text x="96" y="94" fill="#c62828">× g′(x)</text><text x="256" y="94" fill="#c62828">× f′(u)</text>
  <text x="10" y="130" fill="#333">dy/dx = f′(g(x)) · g′(x) — multiply the rate of every stage</text>
</svg>

## Traps
- Forgetting the inner derivative: $\frac{d}{dx}\sin(x^2) = 2x\cos(x^2)$.
- $\frac{d^2y}{dx^2}$ in parametric form is **not** $\frac{d^2y/dt^2}{d^2x/dt^2}$.
- Inverse-trig simplifications change form outside their interval — check the sign of the answer there.
