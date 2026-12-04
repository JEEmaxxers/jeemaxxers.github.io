## Core idea
First law (with $W$ the work done **by** the gas): $\Delta U = Q - W$.
- $\Delta U = nC_v\Delta T$ for an ideal gas in **any** process — internal energy depends only on temperature.
- $W = \int p\,dV$ is the area under the path on a $p$–$V$ diagram (positive for expansion).
- $Q$ follows from the other two. Heat and work depend on the path; $\Delta U$ does not.

<svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="50" y1="180" x2="400" y2="180" stroke="#333"/><line x1="50" y1="180" x2="50" y2="15" stroke="#333"/>
  <text x="392" y="198" fill="#555">V</text><text x="30" y="24" fill="#555">p</text>
  <line x1="90" y1="50" x2="330" y2="50" stroke="#c62828" stroke-width="2"/><text x="150" y="44" fill="#c62828">isobaric: W = pΔV</text>
  <line x1="90" y1="50" x2="90" y2="170" stroke="#2e7d32" stroke-width="2"/><text x="96" y="160" fill="#2e7d32">isochoric: W = 0</text>
  <path d="M90 50 C 150 120, 230 140, 330 150" fill="none" stroke="#1f5fbf" stroke-width="2"/><text x="236" y="126" fill="#1f5fbf">isothermal</text>
  <path d="M90 50 C 130 130, 200 160, 330 170" fill="none" stroke="#6a1b9a" stroke-width="2"/><text x="200" y="172" fill="#6a1b9a">adiabatic (steeper)</text>
</svg>

## The four standard processes
- **Isochoric** ($V$ const): $W = 0$, $Q = nC_v\Delta T$.
- **Isobaric** ($p$ const): $W = p\Delta V = nR\Delta T$, $Q = nC_p\Delta T$. So $Q : \Delta U : W = C_p : C_v : R$; for a diatomic gas this is 7 : 5 : 2.
- **Isothermal** ($T$ const): $\Delta U = 0$, $Q = W = nRT\ln\frac{V_2}{V_1}$.
- **Adiabatic** ($Q = 0$): $pV^\gamma$ = const, $TV^{\gamma - 1}$ = const, and $W = -\Delta U = \frac{p_1V_1 - p_2V_2}{\gamma - 1}$.
- Polytropic $pV^n$ = const has molar heat capacity $C = C_v + \frac{R}{1 - n}$, which covers all four as special cases.

## Cycles and engines
Over a cycle $\Delta U = 0$, so net $Q$ = net $W$ = enclosed area (clockwise on $p$–$V$ means net work done by the gas). Efficiency $\eta = \frac{W}{Q_{\text{in}}}$; a Carnot engine sets the limit $1 - \frac{T_C}{T_H}$.

## Traps
- Sign conventions differ: chemistry books often write $\Delta U = q + w$ with $w$ the work done **on** the system.
- "Heat supplied at constant pressure" means $Q = nC_p\Delta T$, not $nC_v\Delta T$.
- In a free expansion into vacuum no work is done and no heat flows, so $T$ of an ideal gas is unchanged — but the process is not quasi-static, so $pV^\gamma$ does not apply.
- Adiabatic curves are steeper than isotherms by the factor $\gamma$ at the same point.
