## Principal values
| Function | Domain | Principal range |
|---|---|---|
| $\sin^{-1}x$ | $[-1, 1]$ | $[-\frac\pi2, \frac\pi2]$ |
| $\cos^{-1}x$ | $[-1, 1]$ | $[0, \pi]$ |
| $\tan^{-1}x$ | ℝ | $(-\frac\pi2, \frac\pi2)$ |
| $\cot^{-1}x$ | ℝ | $(0, \pi)$ |

So $\sin^{-1}(\sin x) = x$ only for $x \in [-\frac\pi2, \frac\pi2]$; outside that, bring $x$ back into the range first (e.g. $\sin^{-1}(\sin\frac{5\pi}6) = \frac\pi6$).

## Identities
- $\sin^{-1}x + \cos^{-1}x = \frac\pi2$ and $\tan^{-1}x + \cot^{-1}x = \frac\pi2$.
- Odd/even behaviour: $\sin^{-1}(-x) = -\sin^{-1}x$, $\tan^{-1}(-x) = -\tan^{-1}x$, but $\cos^{-1}(-x) = \pi - \cos^{-1}x$.
- $\tan^{-1}x + \tan^{-1}y = \tan^{-1}\frac{x + y}{1 - xy}$ when $xy < 1$ (add $\pi$ when $xy > 1$ and $x, y > 0$). $\tan^{-1}x - \tan^{-1}y = \tan^{-1}\frac{x - y}{1 + xy}$.
- $2\tan^{-1}x = \sin^{-1}\frac{2x}{1 + x^2}$ (for $|x| \le 1$) $= \cos^{-1}\frac{1 - x^2}{1 + x^2}$ (for $x \ge 0$).
- $\cot^{-1}(1 + x + x^2) = \tan^{-1}(x + 1) - \tan^{-1}x$ — the key to telescoping sums and to integrals of $\cot^{-1}$.

<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="20" y1="85" x2="400" y2="85" stroke="#333"/><line x1="210" y1="160" x2="210" y2="10" stroke="#333"/>
  <line x1="20" y1="25" x2="400" y2="25" stroke="#999" stroke-dasharray="4 3"/><line x1="20" y1="145" x2="400" y2="145" stroke="#999" stroke-dasharray="4 3"/>
  <text x="330" y="20" fill="#555">π/2</text><text x="330" y="160" fill="#555">−π/2</text>
  <path d="M20 140 C 120 136, 170 120, 210 85 S 300 34, 400 30" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <text x="250" y="60" fill="#1f5fbf">y = tan⁻¹x</text>
  <text x="20" y="110" fill="#555">approaches ±π/2, never reaches them</text>
</svg>

## Traps
- $\tan^{-1}\frac1x = \cot^{-1}x$ only for $x > 0$.
- Squaring or taking sin of both sides can introduce values outside the principal range — check the answers.
- $\cos^{-1}x$ is never negative.
