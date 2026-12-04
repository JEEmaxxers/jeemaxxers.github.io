## Core idea
Electric flux through a surface counts the field lines crossing it: $\Phi = \oint\vec E\cdot d\vec A$. Gauss's law says that for **any** closed surface
$$\oint\vec E\cdot d\vec A = \frac{q_{\text{enc}}}{\varepsilon_0}.$$
The law is always true, but it only gives $E$ directly when symmetry makes $E$ constant (or zero) over the chosen surface, so that the integral becomes $E\times$area.

## The standard results
- Infinite line charge $\lambda$ (cylindrical surface): $E = \dfrac{\lambda}{2\pi\varepsilon_0 r}$.
- Infinite sheet $\sigma$ (pill-box through the sheet): $E = \dfrac{\sigma}{2\varepsilon_0}$, independent of distance.
- Just outside a conductor: $E = \dfrac{\sigma}{\varepsilon_0}$; inside the conducting material $E = 0$.
- Spherical shell: $E = \dfrac{kQ}{r^2}$ outside, $0$ inside.
- Uniformly charged solid sphere: $E = \dfrac{kQr}{R^3}$ inside (rising linearly), $\dfrac{kQ}{r^2}$ outside.

<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="50" y1="170" x2="400" y2="170" stroke="#333"/>
  <line x1="50" y1="170" x2="50" y2="20" stroke="#333"/>
  <text x="392" y="188" fill="#555">r</text><text x="28" y="28" fill="#555">E</text>
  <line x1="50" y1="170" x2="150" y2="50" stroke="#1f5fbf" stroke-width="2.5"/>
  <path d="M150 50 C 190 100, 250 135, 390 155" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <line x1="150" y1="50" x2="150" y2="170" stroke="#999" stroke-dasharray="4 4"/>
  <text x="143" y="186" fill="#555">R</text>
  <text x="70" y="80" fill="#1f5fbf">∝ r (inside)</text>
  <text x="250" y="120" fill="#1f5fbf">∝ 1/r² (outside)</text>
  <text x="160" y="42" fill="#555">maximum at the surface: kQ/R²</text>
</svg>

## Traps
- Charges outside the Gaussian surface change the field *on* it but not the net flux through it.
- Flux through one face of a cube with $q$ at its centre: $\frac{q}{6\varepsilon_0}$. With $q$ at a corner, the whole cube gets $\frac{q}{8\varepsilon_0}$ and each face touching the corner gets zero.
- For a sheet, $E = \sigma/2\varepsilon_0$ does not fall off with distance — no $1/r^2$.
- Connected conducting spheres share a potential, not a charge: $q \propto r$ and $\sigma \propto 1/r$.
