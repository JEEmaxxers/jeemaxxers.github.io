## Capacitance
- Parallel plates: $C = \frac{\varepsilon_0A}{d}$; filled with dielectric $K$: $KC_0$.
- A slab of thickness $t$ (not filling the gap): $C = \frac{\varepsilon_0A}{d - t + t/K}$. A metal slab: $\frac{\varepsilon_0A}{d - t}$.
- Dielectrics stacked (layers parallel to the plates) act in series; dielectrics side by side act in parallel.
- Isolated sphere: $4\pi\varepsilon_0R$. Spherical capacitor: $\frac{4\pi\varepsilon_0ab}{b - a}$.
- Series: $\frac1C = \sum\frac1{C_i}$ (same charge). Parallel: $C = \sum C_i$ (same voltage).

## Energy and forces
$U = \frac12CV^2 = \frac{Q^2}{2C}$, energy density $\frac12\varepsilon_0E^2$. The attraction between the plates is $\frac{Q^2}{2\varepsilon_0A}$.
- Joining two charged capacitors: common $V = \frac{C_1V_1 + C_2V_2}{C_1 + C_2}$, and energy is lost, $\frac{C_1C_2(V_1 - V_2)^2}{2(C_1 + C_2)}$, as heat and radiation.
- Inserting a dielectric **with the battery connected**: $V$ fixed, so $C$, $Q$ and $U$ all rise by $K$. **After disconnecting**: $Q$ fixed, so $V$ and $U$ fall by $K$.

<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="40" y1="150" x2="200" y2="150" stroke="#333"/><line x1="40" y1="150" x2="40" y2="20" stroke="#333"/>
  <text x="180" y="168" fill="#555">t</text><text x="12" y="30" fill="#555">q</text>
  <path d="M40 150 C 70 70, 110 45, 195 38" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <line x1="40" y1="36" x2="200" y2="36" stroke="#999" stroke-dasharray="4 3"/><text x="150" y="30" fill="#555">CV</text>
  <text x="70" y="120" fill="#1f5fbf">charging: q = CV(1 − e^{−t/RC})</text>
  <line x1="230" y1="150" x2="400" y2="150" stroke="#333"/><line x1="230" y1="150" x2="230" y2="20" stroke="#333"/>
  <path d="M230 36 C 260 110, 300 135, 395 145" fill="none" stroke="#c62828" stroke-width="2.5"/>
  <text x="260" y="70" fill="#c62828">discharging: q = q₀e^{−t/RC}</text>
  <text x="250" y="176" fill="#555">time constant τ = RC (63% of the change)</text>
</svg>

## RC circuits
- Charging: $q = CV(1 - e^{-t/RC})$, with current $\frac VRe^{-t/RC}$. Discharging: $q = q_0e^{-t/RC}$.
- In steady state no current flows through a capacitor branch, so its voltage equals that across whatever it is connected in parallel with.
- Just after closing a switch, an uncharged capacitor behaves like a wire.

## Traps
- Energy stored ($\frac12CV^2$) is only half the work done by the battery ($QV$); the rest is dissipated.
- In series the smallest capacitor takes the largest voltage.
- A conductor slab reduces the effective gap; it does not "add" capacitance in parallel.
