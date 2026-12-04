## Core idea
A body rolls without slipping when its contact point has zero velocity relative to the surface:
$$v_{cm} = \omega R,\qquad a_{cm} = \alpha R.$$
Every point then moves like a point on a body rotating about the contact point: the top moves at $2v_{cm}$, the centre at $v_{cm}$, the contact point at 0.

Kinetic energy splits into two parts: $K = \frac12mv^2 + \frac12I\omega^2 = \frac12mv^2\left(1 + \frac{k^2}{R^2}\right)$, where $I = mk^2$. The factor $\frac{k^2}{R^2}$ is $1$ for a ring, $\frac12$ for a disc or cylinder, $\frac25$ for a solid sphere and $\frac23$ for a hollow sphere.

<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <defs><marker id="ah-rl" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1f5fbf"/></marker></defs>
  <line x1="20" y1="170" x2="400" y2="170" stroke="#555"/>
  <circle cx="160" cy="110" r="60" fill="#eef1f6" stroke="#333" stroke-width="2"/>
  <circle cx="160" cy="110" r="3" fill="#333"/>
  <line x1="160" y1="50" x2="280" y2="50" stroke="#1f5fbf" stroke-width="2.5" marker-end="url(#ah-rl)"/>
  <text x="286" y="54" fill="#1f5fbf">2v (top)</text>
  <line x1="160" y1="110" x2="220" y2="110" stroke="#1f5fbf" stroke-width="2.5" marker-end="url(#ah-rl)"/>
  <text x="226" y="114" fill="#1f5fbf">v (centre)</text>
  <circle cx="160" cy="170" r="4" fill="#c62828"/>
  <text x="170" y="188" fill="#c62828">contact point: v = 0 (instantaneous axis)</text>
  <path d="M120 70 A56 56 0 0 1 200 70" fill="none" stroke="#777" marker-end="url(#ah-rl)"/>
  <text x="146" y="92" fill="#555">ω</text>
</svg>

## Down an incline
Friction supplies the torque that spins the body up. Newton's law for the centre plus torque about the centre give
$$a = \frac{g\sin\theta}{1 + k^2/R^2},\qquad f = \frac{mg\sin\theta}{1 + R^2/k^2},\qquad \mu_{\min} = \frac{\tan\theta}{1 + R^2/k^2}.$$
Energy gives the speed at the bottom directly: $v = \sqrt{\frac{2gh}{1 + k^2/R^2}}$. Race order down the same incline: solid sphere, then disc, then hollow sphere, then ring (smaller $k^2/R^2$ wins). Mass and radius do not matter.

## When it starts by slipping
Kinetic friction acts on the sliding contact. It slows the translation and speeds up the rotation (or the reverse) until $v = \omega R$, and from then on the body rolls with no friction on level ground. Linear and angular impulse from the same friction force give the time and the final speed. Angular momentum about the contact point is conserved, since friction's line of action passes through it.

## Traps
- Static friction in pure rolling does no work, so mechanical energy is conserved.
- Friction on an incline points up the slope for a body rolling down *and* for one rolling up.
- Use $I$ about the centre with $v_{cm}$, or $I$ about the contact point alone — never both together.
