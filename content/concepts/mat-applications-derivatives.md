## Tangents and normals
At $(x_1, y_1)$ on $y = f(x)$: tangent $y - y_1 = f'(x_1)(x - x_1)$, normal $y - y_1 = -\frac1{f'(x_1)}(x - x_1)$. For parametric curves use $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$.

## Monotonicity and extrema
- $f' > 0$ on an interval ⇒ increasing there; $f' < 0$ ⇒ decreasing.
- **Critical points**: $f' = 0$ or $f'$ undefined. A local maximum is where $f'$ changes from + to −, a local minimum where it changes from − to +.
- Second-derivative test: $f'(c) = 0$ with $f''(c) < 0$ is a maximum, $f''(c) > 0$ a minimum. If $f''(c) = 0$, go back to the sign of $f'$.
- On a closed interval the absolute max/min is among the critical values **and** the end values.
- **Rolle:** $f(a) = f(b)$ ⇒ $f'(c) = 0$ for some $c \in (a, b)$. **Lagrange MVT:** $f'(c) = \frac{f(b) - f(a)}{b - a}$. Both need continuity on $[a, b]$ and differentiability on $(a, b)$.

<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="20" y1="150" x2="400" y2="150" stroke="#333"/>
  <path d="M30 140 C 80 20, 140 20, 190 90 S 290 170, 340 60 S 380 20, 395 25" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <circle cx="110" cy="52" r="4" fill="#2e7d32"/><text x="86" y="42" fill="#2e7d32">local max (f′: + → −)</text>
  <circle cx="265" cy="128" r="4" fill="#c62828"/><text x="236" y="170" fill="#c62828">local min (f′: − → +)</text>
  <line x1="60" y1="52" x2="160" y2="52" stroke="#2e7d32" stroke-dasharray="4 3"/>
  <line x1="215" y1="128" x2="315" y2="128" stroke="#c62828" stroke-dasharray="4 3"/>
  <text x="300" y="46" fill="#555">f′ = 0 → horizontal tangent</text>
</svg>

## Optimisation recipe
1. Write the quantity to optimise in terms of **one** variable (use the constraint to eliminate others).
2. Differentiate, solve $f' = 0$ and check it is a maximum or minimum.
3. Compare with the endpoints of the allowed range.
Useful facts: among rectangles of given perimeter the square has the largest area; the largest cylinder in a sphere of radius $R$ has height $\frac{2R}{\sqrt3}$.

## Traps
- $f'(c) = 0$ does not guarantee an extremum ($x^3$ at 0).
- A function can have an extremum where it is not differentiable ($|x|$ at 0).
- "Increasing on an interval" allows $f' = 0$ at isolated points.
