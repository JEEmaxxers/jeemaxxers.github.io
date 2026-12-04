## Core idea
Stress is the restoring force per area; strain is the fractional deformation. Within the proportional limit (Hooke's law) stress = modulus × strain.
- **Young's modulus** (length): $Y = \dfrac{F/A}{\Delta l/l}$, so $\Delta l = \dfrac{Fl}{AY}$.
- **Bulk modulus** (volume): $B = -\dfrac{\Delta p}{\Delta V/V}$. Compressibility is $1/B$.
- **Shear modulus** (shape): $\eta = \dfrac{F/A}{\theta}$ (tangential force, angle of shear).
- **Poisson's ratio** $\sigma = -\dfrac{\text{lateral strain}}{\text{longitudinal strain}}$, between $-1$ and $0.5$. Relations: $Y = 2\eta(1 + \sigma) = 3B(1 - 2\sigma)$.

<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="50" y1="175" x2="400" y2="175" stroke="#333"/><line x1="50" y1="175" x2="50" y2="15" stroke="#333"/>
  <text x="360" y="192" fill="#555">strain</text><text x="10" y="24" fill="#555">stress</text>
  <path d="M50 175 L150 75 C 170 60, 190 58, 210 60 C 250 62, 300 55, 330 70" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <circle cx="150" cy="75" r="4" fill="#2e7d32"/><text x="96" y="68" fill="#2e7d32">proportional limit</text>
  <circle cx="210" cy="60" r="4" fill="#b26a00"/><text x="196" y="48" fill="#b26a00">yield</text>
  <circle cx="330" cy="70" r="4" fill="#c62828"/><text x="306" y="92" fill="#c62828">fracture</text>
  <text x="70" y="140" fill="#1f5fbf">slope = Y</text>
</svg>

## Energy stored
Work done in stretching is stored as elastic energy: $U = \frac12F\,\Delta l = \frac12\cdot\text{stress}\cdot\text{strain}\cdot\text{volume}$, so the energy density is $u = \frac12Y\,\varepsilon^2$.

## Common set-ups
- Two wires in series carry the same tension: $e \propto \frac{l}{AY}$. In parallel they share the extension.
- Wire hanging under its own weight: extension $\frac{\rho gL^2}{2Y}$, half that of the same weight hung at the end. The stress at depth $x$ below the top carries the weight of the part below.
- Thermal stress in a rod clamped at both ends: $Y\alpha\Delta T$.
- Breaking stress is a material property; the breaking **load** scales with area.

## Traps
- $Y$ depends only on the material, not on length or radius. The extension, energy and breaking load do depend on the dimensions.
- Doubling the radius cuts the extension to one-quarter (area ∝ $r^2$).
- For an ideal gas the bulk modulus equals $p$ (isothermal) or $\gamma p$ (adiabatic) — it is not a constant.
