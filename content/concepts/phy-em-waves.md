## Displacement current
In the gap of a charging capacitor no charge flows, but the changing electric flux acts as a current: $I_d = \varepsilon_0\frac{d\Phi_E}{dt} = C\frac{dV}{dt}$. It equals the conduction current in the wires, so Ampère's law holds everywhere once $I_d$ is included.

## Wave properties
- $c = \frac1{\sqrt{\mu_0\varepsilon_0}} = 3\times10^8$ m/s; in a medium $v = c/n$ with $n = \sqrt{\varepsilon_r\mu_r}$.
- Transverse: $\vec E \perp \vec B \perp$ direction of travel, with $\vec E\times\vec B$ pointing along the propagation. $E_0 = cB_0$, and $E$ and $B$ are in phase.
- For $E_y = E_0\sin(\omega t - kx)$ (travelling along $+x$), $B$ lies along $+z$: $B_z = \frac{E_0}{c}\sin(\omega t - kx)$.
- Energy density $u = \frac12\varepsilon_0E^2 + \frac{B^2}{2\mu_0}$, shared equally between the two fields. Average $\bar u = \frac12\varepsilon_0E_0^2$, and intensity $I = c\bar u$.
- Momentum $p = U/c$. Radiation pressure: $I/c$ absorbed, $2I/c$ reflected.
- Force on a charge moving at $v$: electric $qE$ and magnetic $qvB = qv\frac Ec$, so $\frac{F_E}{F_B} = \frac cv$.

<svg viewBox="0 0 440 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="11">
  <text x="10" y="18" fill="#555">Spectrum by wavelength (long → short)</text>
  <rect x="10" y="30" width="80" height="30" fill="#e3efff" stroke="#999"/><text x="20" y="50">radio</text>
  <rect x="90" y="30" width="60" height="30" fill="#e8f1ff" stroke="#999"/><text x="94" y="50">micro</text>
  <rect x="150" y="30" width="60" height="30" fill="#fde2e2" stroke="#999"/><text x="160" y="50">IR</text>
  <rect x="210" y="30" width="40" height="30" fill="#fff1d6" stroke="#999"/><text x="214" y="50">vis</text>
  <rect x="250" y="30" width="60" height="30" fill="#efe3ff" stroke="#999"/><text x="264" y="50">UV</text>
  <rect x="310" y="30" width="60" height="30" fill="#e6e6e6" stroke="#999"/><text x="322" y="50">X-ray</text>
  <rect x="370" y="30" width="60" height="30" fill="#d9f2e0" stroke="#999"/><text x="382" y="50">γ</text>
  <text x="10" y="84" fill="#555">radio: communication · micro: radar, ovens · IR: heat, remote controls · visible: 400–700 nm</text>
  <text x="10" y="104" fill="#555">UV: sterilisation (absorbed by ozone) · X-ray: imaging · γ: nuclear decay, radiotherapy</text>
  <text x="10" y="130" fill="#555">frequency and photon energy increase to the right</text>
</svg>

## Traps
- $E$ and $B$ oscillate **in phase**, not 90° apart as in an LC circuit.
- The magnetic force on a charge in an EM wave is much smaller than the electric force unless $v$ is near $c$.
- The direction of $\vec B$ follows from $\hat E\times\hat B = \hat k$ — check it with a cross product rather than guessing.
