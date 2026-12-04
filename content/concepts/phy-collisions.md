## Centre of mass
$\vec r_{cm} = \frac{\sum m_i\vec r_i}{M}$ (or $\frac1M\int\vec r\,dm$). For a body with a hole, treat the hole as a negative mass. Standard positions: semicircular ring $\frac{2R}{\pi}$, semicircular disc $\frac{4R}{3\pi}$, solid hemisphere $\frac{3R}{8}$, hollow hemisphere $\frac R2$, solid cone $\frac h4$ from the base.

$M\vec a_{cm} = \vec F_{\text{ext}}$ — internal forces, explosions included, never change the motion of the centre of mass.

## Collisions in one dimension
Momentum is conserved: $m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$. The second equation comes from the coefficient of restitution
$$e = \frac{\text{speed of separation}}{\text{speed of approach}} = \frac{v_2 - v_1}{u_1 - u_2}.$$
- Elastic ($e = 1$): KE is conserved. Equal masses exchange velocities. A heavy body hitting a light one at rest sends it off at nearly twice its speed.
- Perfectly inelastic ($e = 0$): the bodies stick together, $v = \frac{m_1u_1 + m_2u_2}{m_1 + m_2}$.
- KE lost $= \frac12\frac{m_1m_2}{m_1 + m_2}(u_1 - u_2)^2(1 - e^2)$.

<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <defs><marker id="ah-co" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1f5fbf"/></marker></defs>
  <text x="10" y="20" fill="#555">before</text>
  <circle cx="80" cy="45" r="18" fill="#e3efff" stroke="#1f5fbf"/><text x="72" y="49">m₁</text>
  <line x1="100" y1="45" x2="150" y2="45" stroke="#1f5fbf" stroke-width="2" marker-end="url(#ah-co)"/><text x="112" y="36" fill="#1f5fbf">u₁</text>
  <circle cx="220" cy="45" r="14" fill="#fdeaea" stroke="#c62828"/><text x="212" y="49">m₂</text><text x="240" y="49" fill="#555">at rest</text>
  <text x="10" y="95" fill="#555">after</text>
  <circle cx="160" cy="120" r="18" fill="#e3efff" stroke="#1f5fbf"/><line x1="180" y1="120" x2="205" y2="120" stroke="#1f5fbf" stroke-width="2" marker-end="url(#ah-co)"/><text x="182" y="111" fill="#1f5fbf">v₁</text>
  <circle cx="290" cy="120" r="14" fill="#fdeaea" stroke="#c62828"/><line x1="306" y1="120" x2="370" y2="120" stroke="#c62828" stroke-width="2" marker-end="url(#ah-co)"/><text x="320" y="111" fill="#c62828">v₂</text>
  <text x="10" y="148" fill="#555">e = (v₂ − v₁)/u₁; momentum along the line of impact is conserved</text>
</svg>

## Oblique collisions
Resolve along the line of centres (where $e$ applies) and perpendicular to it (where each body's velocity is unchanged, for smooth spheres). An elastic collision of equal masses with one at rest sends them off at 90° to each other.

## Traps
- $e$ uses velocity **components along the line of impact**, with signs.
- A bouncing ball: each bounce multiplies the speed by $e$ and the height by $e^2$.
- Momentum is conserved only in directions free of external impulse. A ball hitting the ground exchanges impulse with the Earth vertically.
