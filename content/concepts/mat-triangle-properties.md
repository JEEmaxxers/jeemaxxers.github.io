## Core relations (sides a, b, c opposite angles A, B, C)
- **Sine rule:** $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$.
- **Cosine rule:** $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$ (an obtuse angle faces the side whose square exceeds the sum of the other two).
- **Projection rule:** $a = b\cos C + c\cos B$.
- **Area:** $\Delta = \frac12bc\sin A = \sqrt{s(s - a)(s - b)(s - c)} = rs = \frac{abc}{4R}$, with $s = \frac{a + b + c}2$.
- **Radii:** inradius $r = \frac\Delta s$, circumradius $R = \frac{abc}{4\Delta}$, exradius $r_1 = \frac{\Delta}{s - a}$.
- **Half angles:** $\tan\frac A2 = \sqrt{\frac{(s - b)(s - c)}{s(s - a)}}$. **Napier:** $\tan\frac{B - C}{2} = \frac{b - c}{b + c}\cot\frac A2$.
- Median $m_a = \frac12\sqrt{2b^2 + 2c^2 - a^2}$.

<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <polygon points="60,160 340,160 240,40" fill="#f3f6fb" stroke="#333" stroke-width="2"/>
  <text x="44" y="176">B</text><text x="344" y="176">C</text><text x="236" y="32">A</text>
  <text x="190" y="178" fill="#1f5fbf">a</text><text x="296" y="100" fill="#1f5fbf">b</text><text x="136" y="96" fill="#1f5fbf">c</text>
  <line x1="240" y1="40" x2="240" y2="160" stroke="#c62828" stroke-dasharray="4 3"/><text x="246" y="120" fill="#c62828">h = b sin C</text>
  <text x="250" y="186" fill="#555">Δ = ½·a·h = ½ ab sin C</text>
</svg>

## Heights and distances
Draw the figure with the observer's eye level horizontal. The angle of elevation looks up and the angle of depression looks down; they are equal for alternate interior angles. Reduce to right triangles: height $= d\tan\theta$. For two observation points, eliminate the unknown distance between the two equations.

## Traps
- The sine rule can give two triangles (the ambiguous SSA case) — check whether the second angle, $180° - B$, also fits.
- Use radians or degrees consistently in $\frac12ab\sin C$.
- In heights questions, add the observer's height if the eye is above the ground.
