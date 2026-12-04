## Core idea
Near the Earth's surface, with air resistance ignored, the only force on a projectile is its weight. The acceleration is therefore constant, $\vec a = -g\hat j$: the horizontal velocity never changes, and the vertical velocity changes steadily at rate $g$. Solve the two directions as two separate one-dimensional problems linked only by the time $t$.

For a launch at speed $u$ and angle $\theta$ above the horizontal:
$$x = u\cos\theta\,t,\qquad y = u\sin\theta\,t - \frac12gt^2$$
Removing $t$ gives the path, a parabola: $y = x\tan\theta - \dfrac{gx^2}{2u^2\cos^2\theta}$.

<svg viewBox="0 0 440 215" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="13">
  <defs><marker id="ah-proj" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1f5fbf"/></marker></defs>
  <line x1="20" y1="170" x2="420" y2="170" stroke="#555"/>
  <path d="M40 170 Q200 -90 360 170" fill="none" stroke="#333" stroke-width="2"/>
  <line x1="40" y1="170" x2="84" y2="98" stroke="#1f5fbf" stroke-width="2" marker-end="url(#ah-proj)"/>
  <text x="90" y="96" fill="#1f5fbf">u</text>
  <path d="M70 170 A30 30 0 0 0 56 145" fill="none" stroke="#777"/>
  <text x="74" y="160" fill="#555">θ</text>
  <line x1="200" y1="40" x2="258" y2="40" stroke="#1f5fbf" stroke-width="2" marker-end="url(#ah-proj)"/>
  <text x="212" y="32" fill="#1f5fbf">u cos θ (only)</text>
  <line x1="200" y1="46" x2="200" y2="170" stroke="#999" stroke-dasharray="4 4"/>
  <text x="206" y="112" fill="#555">H</text>
  <line x1="360" y1="170" x2="378" y2="200" stroke="#1f5fbf" stroke-width="2" marker-end="url(#ah-proj)"/>
  <text x="384" y="204" fill="#1f5fbf">speed u again</text>
  <line x1="40" y1="190" x2="358" y2="190" stroke="#555" marker-end="url(#ah-proj)"/>
  <text x="190" y="206" fill="#555">range R</text>
</svg>

## Key results (landing at launch height)
- Time of flight $T = \dfrac{2u\sin\theta}{g}$ — the rise and the fall take equal times.
- Maximum height $H = \dfrac{u^2\sin^2\theta}{2g}$. At the top the velocity is horizontal ($u\cos\theta$), not zero.
- Range $R = \dfrac{u^2\sin2\theta}{g}$, largest ($u^2/g$) at 45°. Angles $\theta$ and $90° - \theta$ give equal ranges, and their flight times satisfy $T_1T_2 = 2R/g$.
- The speed at a given height depends only on that height (energy conservation): $v^2 = u^2 - 2gh$.

## Traps
- At the highest point the acceleration is still $g$ downward; only the vertical velocity is zero.
- Read whether the angle is measured from the horizontal or the vertical before substituting.
- The $T$, $H$, $R$ formulas assume landing at the launch level. From a cliff or a roof, solve $y(t) = -h$ directly.
- Two projectiles in flight see each other moving in a straight line at constant velocity (both accelerate at $g$) — the quickest way to decide whether they collide.
