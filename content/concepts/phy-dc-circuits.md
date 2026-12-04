## Core idea
- **Junction rule (KCL):** current into a junction = current out (charge conservation).
- **Loop rule (KVL):** going round any closed loop, the potential changes add to zero (energy conservation).
- Sign habit: crossing a resistor *with* the assumed current, the potential drops by $IR$. Crossing a cell from − to +, it rises by $E$. A current that comes out negative simply flows the other way.

A faster alternative is **node potentials**: set one junction to 0 V, write the other junction potentials as unknowns, and apply KCL at each node with $I = \frac{V_a - V_b}{R}$.

<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <polyline points="60,40 360,40 360,150 60,150 60,40" fill="none" stroke="#333" stroke-width="2"/>
  <line x1="210" y1="40" x2="210" y2="150" stroke="#333" stroke-width="2"/>
  <rect x="120" y="32" width="40" height="16" fill="#fff" stroke="#333"/><text x="126" y="26" fill="#555">R₁</text>
  <rect x="270" y="32" width="40" height="16" fill="#fff" stroke="#333"/><text x="276" y="26" fill="#555">R₂</text>
  <rect x="202" y="80" width="16" height="36" fill="#fff" stroke="#333"/><text x="224" y="102" fill="#555">R₃</text>
  <line x1="52" y1="85" x2="68" y2="85" stroke="#333" stroke-width="3"/><line x1="55" y1="93" x2="65" y2="93" stroke="#333" stroke-width="3"/>
  <text x="18" y="93" fill="#555">E₁</text>
  <line x1="352" y1="85" x2="368" y2="85" stroke="#333" stroke-width="3"/><line x1="355" y1="93" x2="365" y2="93" stroke="#333" stroke-width="3"/>
  <text x="376" y="93" fill="#555">E₂</text>
  <circle cx="210" cy="40" r="4" fill="#c62828"/><text x="196" y="62" fill="#c62828">node A</text>
  <circle cx="210" cy="150" r="4" fill="#1f5fbf"/><text x="186" y="172" fill="#1f5fbf">node B = 0 V</text>
  <text x="70" y="182" fill="#555">KCL at A: (V_A − E₁)/R₁ + V_A/R₃ + (V_A − E₂)/R₂ = 0</text>
</svg>

## Cells and power
- Real cell: terminal voltage $V = E - Ir$ while discharging ($E + Ir$ while being charged).
- Cells in series add emfs and internal resistances. Parallel cells: $E_{\text{eq}} = \frac{\sum E_i/r_i}{\sum 1/r_i}$.
- Maximum power into an external load when $R = r$: $P_{\max} = E^2/4r$ (efficiency only 50%).

## Bridges and meters
- Balanced Wheatstone bridge: $P/Q = R/S$, and the galvanometer arm carries no current, so it can be removed.
- Meter bridge: $\frac RS = \frac{l}{100 - l}$. Potentiometer: $\frac{E_1}{E_2} = \frac{l_1}{l_2}$ (no current drawn at balance).
- Ammeter: galvanometer with a small shunt $S = \frac{I_gG}{I - I_g}$. Voltmeter: galvanometer with a large series resistance.

## Traps
- Symmetric networks: points at equal potential can be joined, and resistors between them removed.
- A wire stretched to $n$ times its length has $n^2$ times the resistance (volume fixed).
- In steady DC a capacitor branch carries no current. Its voltage equals that of the part of the circuit it is connected across.
