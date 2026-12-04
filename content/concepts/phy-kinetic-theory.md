## Pressure and temperature
- $pV = nRT = NkT$ and $p = \frac13\rho\,v_{\text{rms}}^2$.
- Mean translational KE per molecule: $\frac32kT$ — the same for every gas at the same temperature. Per mole: $\frac32RT$.
- Speeds: $v_{\text{rms}} = \sqrt{\frac{3RT}{M}}$, $v_{\text{avg}} = \sqrt{\frac{8RT}{\pi M}}$, $v_{\text{mp}} = \sqrt{\frac{2RT}{M}}$, in the ratio ≈ 1.22 : 1.13 : 1. $M$ is in kg/mol.
- Mean free path: $\lambda = \frac{kT}{\sqrt2\pi d^2p}$ — longer at low pressure.
- Dalton: partial pressures add. Two vessels joined at a common pressure share moles: $\frac{pV}{T}$ adds.

## Equipartition
Each quadratic energy term (degree of freedom) averages $\frac12kT$.
| Gas | $f$ | $C_v$ | $C_p$ | $\gamma$ |
|---|---|---|---|---|
| monatomic | 3 | $\frac32R$ | $\frac52R$ | $\frac53$ |
| diatomic (rigid) | 5 | $\frac52R$ | $\frac72R$ | $\frac75$ |
| diatomic + vibration | 7 | $\frac72R$ | $\frac92R$ | $\frac97$ |
| non-linear polyatomic (rigid) | 6 | $3R$ | $4R$ | $\frac43$ |

In general $U = \frac f2nRT$ and $\gamma = 1 + \frac2f$. For a mixture, $C_{v,\text{mix}} = \frac{\sum n_iC_{v,i}}{\sum n_i}$.

<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="40" y1="150" x2="400" y2="150" stroke="#333"/><line x1="40" y1="150" x2="40" y2="20" stroke="#333"/>
  <text x="380" y="166" fill="#555">speed</text><text x="10" y="28" fill="#555">f(v)</text>
  <path d="M40 150 C 90 150, 110 40, 150 40 C 200 40, 260 130, 395 146" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <path d="M40 150 C 110 150, 150 85, 200 85 C 250 85, 320 135, 395 148" fill="none" stroke="#c62828" stroke-width="2.5"/>
  <text x="120" y="34" fill="#1f5fbf">low T</text><text x="210" y="80" fill="#c62828">high T: peak moves right and flattens</text>
  <line x1="150" y1="40" x2="150" y2="150" stroke="#1f5fbf" stroke-dasharray="3 3"/><text x="130" y="164" fill="#1f5fbf">v_mp</text>
</svg>

## Traps
- $v_{\text{rms}}$ depends on $T$ and $M$ — at the same temperature H₂ molecules move 4 times faster than O₂ molecules, even though their mean KE is equal.
- Doubling the pressure at constant temperature doesn't change any molecular speed.
- The average KE of a diatomic molecule ($\frac52kT$) exceeds its translational part ($\frac32kT$).
