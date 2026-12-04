## Straight lines (the toolkit)
- Slope $m = \tan\theta$, angle between lines $\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1m_2}\right|$; parallel $m_1 = m_2$, perpendicular $m_1m_2 = -1$.
- Distance from $(x_1, y_1)$ to $ax + by + c = 0$: $\frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$. Between parallel lines: $\frac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$.
- Foot of perpendicular: $\frac{x - x_1}{a} = \frac{y - y_1}{b} = -\frac{ax_1 + by_1 + c}{a^2 + b^2}$; the image doubles the right side.
- Triangle centres: centroid (average of vertices), incentre $\frac{ax_1 + bx_2 + cx_3}{a + b + c}$ (side lengths as weights), orthocentre (altitudes). In an equilateral triangle they coincide.
- A triangle from its side midpoints $D, E, F$: $A = E + F - D$, and so on.
- Family through the intersection of $L_1 = 0$ and $L_2 = 0$: $L_1 + \lambda L_2 = 0$.

## Circles
- $(x - h)^2 + (y - k)^2 = r^2$, or $x^2 + y^2 + 2gx + 2fy + c = 0$ with centre $(-g, -f)$ and $r = \sqrt{g^2 + f^2 - c}$.
- A line is a tangent, secant or misses the circle as the distance $d$ from the centre is $=$, $<$ or $>$ $r$. Chord length $= 2\sqrt{r^2 - d^2}$.
- Tangent at a point, or chord of contact: $T = 0$. Chord with a given midpoint: $T = S_1$. Tangent length from an outside point: $\sqrt{S_1}$.
- Intercept on the x-axis: $2\sqrt{g^2 - c}$; the circle touches the x-axis iff $g^2 = c$. A circle through the origin has $c = 0$.
- Two circles: separate, touching or intersecting as $C_1C_2$ compares with $r_1 + r_2$ and $|r_1 - r_2|$ (4, 3, 2, 1 or 0 common tangents). Orthogonal: $2g_1g_2 + 2f_1f_2 = c_1 + c_2$.
- Max/min distance from an outside point $P$ to the circle: $CP \pm r$.

<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <circle cx="150" cy="95" r="70" fill="#f3f6fb" stroke="#1f5fbf" stroke-width="2"/>
  <circle cx="150" cy="95" r="3" fill="#333"/><text x="138" y="112">C</text>
  <line x1="40" y1="60" x2="300" y2="140" stroke="#c62828" stroke-width="2"/>
  <line x1="150" y1="95" x2="161" y2="59" stroke="#333" stroke-dasharray="4 3"/><text x="160" y="84" fill="#333">d</text>
  <line x1="150" y1="95" x2="215" y2="120" stroke="#2e7d32"/><text x="186" y="120" fill="#2e7d32">r</text>
  <text x="250" y="60" fill="#c62828">secant: d &lt; r</text>
  <text x="250" y="80" fill="#555">chord = 2√(r² − d²)</text>
</svg>

## Traps
- A circle meeting the axes in "exactly three points" passes through the origin.
- Equal intercepts on both axes means $|g| = |f|$ when the circle passes through the origin.
- For the foot of a perpendicular, don't drop the sign of $ax_1 + by_1 + c$.
