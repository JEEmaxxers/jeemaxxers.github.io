## One definition
Distance to a focus = $e\,\times$ distance to the directrix. $e = 1$ gives a parabola, $e < 1$ an ellipse, $e > 1$ a hyperbola.

| | Parabola $y^2 = 4ax$ | Ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) | Hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ |
|---|---|---|---|
| relation | — | $b^2 = a^2(1 - e^2)$ | $b^2 = a^2(e^2 - 1)$ |
| foci | $(a, 0)$ | $(\pm ae, 0)$ | $(\pm ae, 0)$ |
| directrix | $x = -a$ | $x = \pm a/e$ | $x = \pm a/e$ |
| latus rectum | $4a$ | $2b^2/a$ | $2b^2/a$ |
| point | $(at^2, 2at)$ | $(a\cos\theta, b\sin\theta)$ | $(a\sec\theta, b\tan\theta)$ |
| focal property | $SP = x + a$ | $SP + S'P = 2a$ | $\lvert SP - S'P\rvert = 2a$ |

<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="20" y1="95" x2="400" y2="95" stroke="#999"/><line x1="210" y1="10" x2="210" y2="180" stroke="#999"/>
  <ellipse cx="210" cy="95" rx="140" ry="80" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <circle cx="310" cy="95" r="4" fill="#c62828"/><circle cx="110" cy="95" r="4" fill="#c62828"/>
  <text x="302" y="112" fill="#c62828">S</text><text x="102" y="112" fill="#c62828">S′</text>
  <circle cx="270" cy="30" r="4" fill="#333"/><text x="276" y="26">P</text>
  <line x1="270" y1="30" x2="310" y2="95" stroke="#2e7d32"/><line x1="270" y1="30" x2="110" y2="95" stroke="#2e7d32"/>
  <text x="150" y="50" fill="#2e7d32">SP + S′P = 2a</text>
  <text x="340" y="185" fill="#555">ae = distance of focus from centre</text>
</svg>

## Tangents and chords
- Tangent at $(x_1, y_1)$: replace $x^2 \to xx_1$, $y^2 \to yy_1$, $x \to \frac{x + x_1}2$ (the "$T = 0$" rule). The chord with a given midpoint is $T = S_1$.
- Slope-$m$ tangents: $y = mx + \frac am$ (parabola), $y = mx \pm\sqrt{a^2m^2 + b^2}$ (ellipse), $y = mx \pm\sqrt{a^2m^2 - b^2}$ (hyperbola).
- Parabola chords: slope of the chord joining $t_1, t_2$ is $\frac{2}{t_1 + t_2}$. A focal chord has $t_1t_2 = -1$. The normal at $t$ meets the curve again at $t' = -t - \frac2t$.
- Hyperbola asymptotes: $y = \pm\frac bax$. A rectangular hyperbola has $e = \sqrt2$; $xy = c^2$ has points $(ct, c/t)$.

## Traps
- For an ellipse with the major axis along $y$ ($b > a$), swap roles: $a^2 = b^2(1 - e^2)$ and the foci are on the y-axis.
- The latus-rectum formula $2b^2/a$ uses $a$ = semi-transverse axis for the hyperbola.
- An eccentricity condition often arrives as the root of a quadratic — keep the root that fits the conic ($e > 1$ or $e < 1$).
