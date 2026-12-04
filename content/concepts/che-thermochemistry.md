## First law, chemistry style
$\Delta U = q + w$ with $w = -p_{\text{ext}}\Delta V$ (work done **on** the system is positive).
- A bomb calorimeter (constant volume) measures $\Delta U$. A coffee-cup calorimeter (constant pressure) measures $\Delta H$.
- $\Delta H = \Delta U + \Delta n_gRT$, with $\Delta n_g$ = moles of gaseous products − gaseous reactants.
- Reversible isothermal expansion of an ideal gas: $w = -2.303\,nRT\log\frac{V_2}{V_1}$. Free expansion: $w = 0$.

## Hess's law
Enthalpy is a state function, so reaction enthalpies add like the equations.
- From formation enthalpies: $\Delta_rH = \sum\Delta_fH(\text{products}) - \sum\Delta_fH(\text{reactants})$. Elements in their standard states have $\Delta_fH = 0$.
- From combustion enthalpies: reactants − products (the reverse order).
- From bond enthalpies (gas-phase): bonds broken − bonds formed.

<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <defs><marker id="ah-hs" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1f5fbf"/></marker></defs>
  <text x="20" y="40">C(s) + O₂(g)</text><text x="300" y="40">CO₂(g)</text>
  <text x="170" y="150">CO(g) + ½O₂(g)</text>
  <line x1="110" y1="36" x2="290" y2="36" stroke="#1f5fbf" stroke-width="2" marker-end="url(#ah-hs)"/><text x="160" y="28" fill="#1f5fbf">ΔH = ΔH₁ + ΔH₂</text>
  <line x1="70" y1="48" x2="170" y2="136" stroke="#555" marker-end="url(#ah-hs)"/><text x="80" y="104" fill="#555">ΔH₁</text>
  <line x1="280" y1="136" x2="320" y2="50" stroke="#555" marker-end="url(#ah-hs)"/><text x="310" y="104" fill="#555">ΔH₂</text>
  <text x="20" y="175" fill="#555">Any path between the same states gives the same ΔH.</text>
</svg>

## Entropy and Gibbs energy
- $\Delta S = \frac{q_{\text{rev}}}{T}$. At a phase change, $\Delta S = \frac{\Delta H_{\text{trans}}}{T_{\text{trans}}}$. More gas moles, higher temperature and dissolving usually increase entropy.
- $\Delta G = \Delta H - T\Delta S$. A process is spontaneous if $\Delta G < 0$ at constant $T$ and $p$. With $\Delta H$ and $\Delta S$ of the same sign, the switch-over temperature is $T = \Delta H/\Delta S$.
- $\Delta G° = -RT\ln K = -2.303RT\log K$ and $\Delta G° = -nFE°$.
- Van 't Hoff: $\log\frac{K_2}{K_1} = \frac{\Delta H°}{2.303R}\left(\frac1{T_1} - \frac1{T_2}\right)$. The slope of $\log K$ against $1/T$ is $-\frac{\Delta H°}{2.303R}$.

## Traps
- Keep kJ and J apart: $T\Delta S$ is usually worked out in J.
- The sign of $\Delta_{\text{combustion}}H$ is negative; "heat released" data are magnitudes.
- At equilibrium $\Delta G = 0$, not $\Delta G° = 0$.
