## Expansion
- $\Delta L = L\alpha\Delta T$, $\Delta A = A\beta\Delta T$, $\Delta V = V\gamma\Delta T$ with $\beta = 2\alpha$ and $\gamma = 3\alpha$ (isotropic solids). A hole expands as if it were made of the surrounding material.
- A liquid in a container: $\gamma_{\text{apparent}} = \gamma_{\text{liquid}} - \gamma_{\text{container}}$.
- Thermal stress in a clamped rod: $Y\alpha\Delta T$. A pendulum clock runs slow when heated, losing $\frac12\alpha\Delta T\times86400$ s per day.

## Calorimetry
- $Q = mc\Delta T$ (no phase change) and $Q = mL$ (at constant temperature). In a closed mixture, heat lost = heat gained.
- For ice–water–steam problems, first check how much heat is available to melt or boil before assuming a final temperature.
- Temperature scales: $\frac{C}{100} = \frac{F - 32}{180} = \frac{K - 273}{100}$.

## Heat transfer
- Conduction: $\frac{dQ}{dt} = \frac{kA\Delta T}{L}$. The thermal resistance $R_{th} = \frac{L}{kA}$ adds in series and in parallel exactly like electrical resistance.
- Newton's law of cooling (small temperature excess): $\frac{dT}{dt} = -K(T - T_0)$. Average form: $\frac{T_1 - T_2}{t} = K\left(\frac{T_1 + T_2}{2} - T_0\right)$.
- Radiation (Stefan, Wien, Kirchhoff) is covered on the kinetic-theory and radiation page.

<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <rect x="40" y="50" width="140" height="40" fill="#fde2e2" stroke="#c62828"/><text x="80" y="75" fill="#c62828">k₁, L₁</text>
  <rect x="180" y="50" width="140" height="40" fill="#e3efff" stroke="#1f5fbf"/><text x="220" y="75" fill="#1f5fbf">k₂, L₂</text>
  <text x="10" y="74" fill="#333">T₁</text><text x="330" y="74" fill="#333">T₂</text>
  <text x="40" y="120" fill="#555">series: R = L₁/(k₁A) + L₂/(k₂A);   heat current H = (T₁ − T₂)/R</text>
  <text x="40" y="140" fill="#555">interface temperature follows from equal H in both slabs</text>
</svg>

## Traps
- Linear expansion of a rod changes its length but not its mass. Its density falls by the factor $1 - \gamma\Delta T$.
- Latent heat is absorbed at a **constant** temperature; heating curves have flat steps.
- Newton's law of cooling needs a small temperature difference from the surroundings; it is not the same as Stefan's $T^4$ law.
