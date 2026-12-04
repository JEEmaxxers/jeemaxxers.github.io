## Forms
$z = x + iy = r(\cos\theta + i\sin\theta) = re^{i\theta}$, with $r = |z| = \sqrt{x^2 + y^2}$ and $\theta = \arg z$. The principal value lies in $(-\pi, \pi]$; use the quadrant of $(x, y)$, not just $\tan^{-1}(y/x)$.
- $z\bar z = |z|^2$, $\frac1z = \frac{\bar z}{|z|^2}$, $|z_1z_2| = |z_1||z_2|$, $\arg(z_1z_2) = \arg z_1 + \arg z_2$ (mod $2\pi$).
- De Moivre: $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$ — powers of a complex number in polar form are immediate.
- Cube roots of unity: $1, \omega, \omega^2$ with $1 + \omega + \omega^2 = 0$ and $\omega^3 = 1$. The $n$-th roots of unity sum to 0 and sit on the unit circle as a regular $n$-gon.
- Square root: find $a + ib$ with $(a + ib)^2 = z$ by matching real and imaginary parts (e.g. $\sqrt{5 + 12i} = \pm(3 + 2i)$).

## Geometry
- $|z - z_0| = r$: circle centred at $z_0$. $|z - z_1| = |z - z_2|$: perpendicular bisector.
- $|z - z_1| + |z - z_2| = 2a$: an ellipse if $2a > |z_1 - z_2|$, the segment itself if equal.
- $\arg\frac{z - z_1}{z - z_2} = \theta$: an arc through $z_1$ and $z_2$. With $\theta = \frac\pi2$, $z$ lies on the circle with $z_1z_2$ as diameter.
- Rotation: $z_3 - z_1 = (z_2 - z_1)e^{i\alpha}\frac{|z_3 - z_1|}{|z_2 - z_1|}$.
- Triangle inequality: $\big||z_1| - |z_2|\big| \le |z_1 \pm z_2| \le |z_1| + |z_2|$ — the tool for maximum/minimum of $|z|$.

<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <defs><marker id="ah-cx" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1f5fbf"/></marker></defs>
  <line x1="40" y1="160" x2="400" y2="160" stroke="#333"/><line x1="120" y1="190" x2="120" y2="10" stroke="#333"/>
  <text x="390" y="176" fill="#555">Re</text><text x="126" y="20" fill="#555">Im</text>
  <line x1="120" y1="160" x2="240" y2="80" stroke="#1f5fbf" stroke-width="2" marker-end="url(#ah-cx)"/>
  <text x="246" y="80" fill="#1f5fbf">z = r e^{iθ}</text>
  <line x1="120" y1="160" x2="160" y2="40" stroke="#c62828" stroke-width="2" marker-end="url(#ah-cx)"/>
  <text x="166" y="38" fill="#c62828">z·e^{iα}: rotated by α</text>
  <path d="M160 160 A40 40 0 0 0 153 138" fill="none" stroke="#777"/><text x="164" y="150" fill="#555">θ</text>
  <text x="180" y="122" fill="#555">|z| = r</text>
</svg>

## Traps
- $\arg(-1 - i) = -\frac{3\pi}{4}$, not $\frac\pi4$.
- Equations like $|z - a| = |z - b|$ have infinitely many solutions (a line). Count intersections of loci to get "number of $z$".
- Conjugate roots come in pairs only for polynomials with **real** coefficients.
