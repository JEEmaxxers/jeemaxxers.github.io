## Fluid statics
- $p = p_0 + \rho gh$ at depth $h$ (the same at every point on a horizontal level in one connected liquid).
- Pascal: pressure applied to an enclosed liquid is transmitted undiminished, so a hydraulic lift gives $\frac{F_1}{A_1} = \frac{F_2}{A_2}$.
- Archimedes: buoyant force = weight of fluid displaced, $\rho_fV_{\text{sub}}g$. A floating body has fraction $\rho_{\text{body}}/\rho_{\text{fluid}}$ submerged. Any extra load on a floating block equals the weight of the extra water displaced.

## Flow
- Continuity: $A_1v_1 = A_2v_2$ (incompressible).
- Bernoulli along a streamline: $p + \frac12\rho v^2 + \rho gh = \text{constant}$ (steady, non-viscous, incompressible).
- Torricelli: efflux speed $v = \sqrt{2gh}$ from depth $h$. A hole at height $y$ above the ground in a tank of height $H$ throws water a horizontal distance $2\sqrt{h\,y}$ with $h = H - y$. The maximum is at $y = H/2$.

<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <rect x="40" y="30" width="110" height="140" fill="#e3efff" stroke="#333"/>
  <line x1="40" y1="45" x2="150" y2="45" stroke="#1f5fbf"/><text x="50" y="40" fill="#1f5fbf">water surface</text>
  <line x1="150" y1="110" x2="160" y2="110" stroke="#333" stroke-width="3"/>
  <path d="M160 110 C 200 110, 250 130, 300 190" fill="none" stroke="#1f5fbf" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="30" y1="45" x2="30" y2="110" stroke="#c62828"/><text x="8" y="80" fill="#c62828">h</text>
  <line x1="170" y1="110" x2="170" y2="190" stroke="#999"/><text x="176" y="154" fill="#555">y</text>
  <line x1="20" y1="190" x2="400" y2="190" stroke="#555"/>
  <text x="200" y="100" fill="#333">v = √(2gh)</text>
  <text x="230" y="182" fill="#333">range = 2√(h·y)</text>
</svg>

## Viscosity
- Viscous force $F = \eta A\frac{dv}{dy}$. Stokes' drag on a sphere: $F = 6\pi\eta rv$.
- Terminal velocity: $v_t = \frac{2r^2(\rho - \sigma)g}{9\eta}$, so $v_t \propto r^2$. Splitting a drop into $n$ droplets divides $v_t$ by $n^{2/3}$.
- Poiseuille flow: $Q = \frac{\pi pr^4}{8\eta l}$ — very sensitive to radius.

## Surface tension
- $S$ = force per length = energy per unit area of new surface.
- Excess pressure: $\frac{2S}{R}$ inside a drop, $\frac{4S}{R}$ inside a soap bubble (two surfaces).
- Capillary rise: $h = \frac{2S\cos\theta}{\rho gr}$, so $hr$ is constant. Mercury, with $\theta > 90°$, is depressed.
- Splitting a drop of radius $R$ into $n$ droplets costs $4\pi R^2S(n^{1/3} - 1)$.

## Traps
- Bernoulli needs points on the same streamline in steady flow; it does not apply across a viscous pipe without losses.
- The buoyant force depends on the displaced volume, not on the depth.
- Apparent weight in a liquid $= W(1 - \rho_f/\rho_b)$; in an accelerating container replace $g$ by $g_{\text{eff}}$.
