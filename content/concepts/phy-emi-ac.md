## Induction
- Faraday–Lenz: $\varepsilon = -N\frac{d\Phi}{dt}$, $\Phi = BA\cos\theta$. The induced current opposes the change that causes it.
- Motional emf: $\varepsilon = Bvl$ for a rod, $\frac12B\omega l^2$ for a rod rotating about one end, $NBA\omega\sin\omega t$ for a rotating coil.
- The charge that flows is $q = \frac{N\Delta\Phi}{R}$, independent of how fast the flux changes.
- Self-inductance: $\varepsilon = -L\frac{dI}{dt}$, with $L = \mu_0n^2Al$ for a solenoid. Energy $\frac12LI^2$ and energy density $\frac{B^2}{2\mu_0}$.
- LR circuit: $I = \frac ER(1 - e^{-Rt/L})$ while growing, $I_0e^{-Rt/L}$ while decaying; $\tau = L/R$. The voltage across the ideal inductance part is $E - IR$.

## AC circuits
- $V_{\text{rms}} = V_0/\sqrt2$; the average over half a cycle is $2V_0/\pi$.
- $X_L = \omega L$ (current lags by 90°), $X_C = \frac1{\omega C}$ (current leads by 90°).
- Series LCR: $Z = \sqrt{R^2 + (X_L - X_C)^2}$, $\tan\phi = \frac{X_L - X_C}{R}$.
- Resonance at $\omega_0 = \frac1{\sqrt{LC}}$: $Z = R$ and the current is maximum. Quality factor $Q = \frac{\omega_0L}{R}$.
- Power $P = V_{\text{rms}}I_{\text{rms}}\cos\phi$ with power factor $\frac RZ$. Pure L or C draws no average power (wattless current).
- Ideal transformer: $\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s}$.

<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <defs><marker id="ah-ac" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1f5fbf"/></marker></defs>
  <line x1="60" y1="150" x2="260" y2="150" stroke="#1f5fbf" stroke-width="2.5" marker-end="url(#ah-ac)"/><text x="140" y="170" fill="#1f5fbf">V_R = IR</text>
  <line x1="60" y1="150" x2="60" y2="40" stroke="#c62828" stroke-width="2.5" marker-end="url(#ah-ac)"/><text x="20" y="36" fill="#c62828">V_L − V_C</text>
  <line x1="60" y1="150" x2="258" y2="42" stroke="#333" stroke-width="2.5" marker-end="url(#ah-ac)"/><text x="190" y="60">V (= IZ)</text>
  <path d="M110 150 A50 50 0 0 0 104 126" fill="none" stroke="#777"/><text x="114" y="140" fill="#555">φ</text>
  <text x="280" y="100" fill="#555">phasor diagram, series LCR</text>
  <text x="280" y="120" fill="#555">cos φ = R/Z</text>
</svg>

## Traps
- An emf is induced only by a **changing** flux; a steady field and a stationary loop give nothing.
- In a rotating coil the emf is largest when the coil's plane is parallel to $B$ (the flux is zero there but changing fastest).
- $V_{\text{rms}}$ across L and C can each exceed the supply voltage at resonance.
