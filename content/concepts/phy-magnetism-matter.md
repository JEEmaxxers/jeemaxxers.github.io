## Bar magnet as a dipole
- Axial field $B = \frac{\mu_0}{4\pi}\frac{2M}{r^3}$, equatorial field $\frac{\mu_0}{4\pi}\frac{M}{r^3}$ (short magnet, $r \gg$ length) — twice as strong on the axis.
- In a uniform field: torque $\vec\tau = \vec M\times\vec B$, energy $U = -MB\cos\theta$, small oscillations with $T = 2\pi\sqrt{\frac{I}{MB}}$.
- Cutting a magnet along its length halves $M$ (the pole strength is unchanged). Bending it into a semicircle gives $M' = \frac{2M}{\pi}$; bending it at the middle into an L gives $\frac{M}{\sqrt2}$.
- A current loop is equivalent to a magnet with $M = NIA$ — the same formulas apply.

## Earth's magnetism
$B_H = B\cos\delta$, $B_V = B\sin\delta$, $\tan\delta = \frac{B_V}{B_H}$ ($\delta$ = dip). In a vertical plane at angle $\theta$ to the magnetic meridian the apparent dip is $\tan\delta' = \frac{\tan\delta}{\cos\theta}$. Tangent law: $B = B_H\tan\theta$.

<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <defs><marker id="ah-mm" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1f5fbf"/></marker></defs>
  <line x1="60" y1="40" x2="260" y2="40" stroke="#1f5fbf" stroke-width="2.5" marker-end="url(#ah-mm)"/><text x="140" y="32" fill="#1f5fbf">B_H</text>
  <line x1="60" y1="40" x2="60" y2="150" stroke="#c62828" stroke-width="2.5" marker-end="url(#ah-mm)"/><text x="30" y="100" fill="#c62828">B_V</text>
  <line x1="60" y1="40" x2="258" y2="148" stroke="#333" stroke-width="2.5" marker-end="url(#ah-mm)"/><text x="170" y="112">B</text>
  <path d="M110 40 A50 50 0 0 1 104 64" fill="none" stroke="#777"/><text x="116" y="62" fill="#555">δ (dip)</text>
  <text x="280" y="60" fill="#555">tan δ = B_V / B_H</text>
  <text x="280" y="84" fill="#555">δ = 0 at the magnetic</text><text x="280" y="100" fill="#555">equator, 90° at the poles</text>
</svg>

## Magnetic materials
$B = \mu_0(H + M)$, $\chi = \frac MH$, $\mu_r = 1 + \chi$.
| Type | $\chi$ | Behaviour |
|---|---|---|
| diamagnetic | small, negative | weakly repelled; independent of $T$ (Bi, Cu, water, superconductors: $\chi = -1$) |
| paramagnetic | small, positive | weakly attracted; Curie law $\chi = C/T$ (Al, O₂) |
| ferromagnetic | large, positive | domains; hysteresis; above the Curie temperature becomes paramagnetic, $\chi = \frac{C}{T - T_c}$ |

Soft iron (low coercivity, small hysteresis loss) suits electromagnets and transformer cores. Steel (high retentivity and coercivity) suits permanent magnets.

## Traps
- $H$ inside a solenoid core is $nI$; $B$ is $\mu_0\mu_rnI$. Don't swap them.
- Apparent dip is always ≥ the true dip.
- "Magnetic intensity" usually means $H$, in A/m.
