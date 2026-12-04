## Standard results (add $+C$)
$\int x^n\,dx = \frac{x^{n + 1}}{n + 1}$, $\int\frac{dx}x = \ln|x|$, $\int e^x\,dx = e^x$, $\int\tan x\,dx = \ln|\sec x|$, $\int\sec x\,dx = \ln|\sec x + \tan x|$.
$$\int\frac{dx}{x^2 + a^2} = \frac1a\tan^{-1}\frac xa,\quad \int\frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\frac xa,\quad \int\frac{dx}{x^2 - a^2} = \frac1{2a}\ln\left|\frac{x - a}{x + a}\right|,\quad \int\frac{dx}{\sqrt{x^2 \pm a^2}} = \ln\left|x + \sqrt{x^2 \pm a^2}\right|$$

## Methods
1. **Substitution:** look for a function and its derivative. $\int\frac{f'(x)}{f(x)}dx = \ln|f(x)|$; $\int f'(x)[f(x)]^n dx = \frac{[f(x)]^{n + 1}}{n + 1}$.
2. **Trig forms:** convert to $\tan x$ when the powers of sin and cos add to an even number — divide by $\cos^nx$, then put $t = \tan x$. $\int\frac{dx}{a + b\cos x}$ uses $t = \tan\frac x2$.
3. **By parts:** $\int u\,v\,dx = u\int v - \int u'\left(\int v\right)$, choosing $u$ in the ILATE order (inverse trig, log, algebraic, trig, exponential).
4. **The $e^x$ pattern:** $\int e^x[f(x) + f'(x)]\,dx = e^xf(x)$ — reorganise the integrand to expose it.
5. **Partial fractions:** for a proper rational function, factor the denominator; repeated and quadratic factors take the standard forms.
6. **Quadratic under a root:** complete the square, then use the standard forms.

<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <rect x="10" y="10" width="400" height="26" rx="5" fill="#e3efff" stroke="#1f5fbf"/><text x="20" y="28" fill="#1f5fbf">1. standard form?  →  2. substitution (f and f′ both visible)?</text>
  <rect x="10" y="46" width="400" height="26" rx="5" fill="#f3f6fb" stroke="#999"/><text x="20" y="64" fill="#333">3. product of two unrelated functions → by parts (ILATE)</text>
  <rect x="10" y="82" width="400" height="26" rx="5" fill="#f3f6fb" stroke="#999"/><text x="20" y="100" fill="#333">4. eˣ times something → look for f + f′</text>
  <rect x="10" y="118" width="400" height="26" rx="5" fill="#f3f6fb" stroke="#999"/><text x="20" y="136" fill="#333">5. rational → partial fractions;  √(quadratic) → complete the square</text>
</svg>

## Traps
- Forgetting the chain factor after substituting ($dx = \frac{dt}{f'(x)}$).
- $\int\frac{dx}{x}$ is $\ln|x|$, with the absolute value.
- Two correct answers can differ by a constant — compare by differentiating, not by appearance.
