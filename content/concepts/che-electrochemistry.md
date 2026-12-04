## Cells
In a galvanic cell the electrode with the **higher reduction potential** is the cathode (reduction), and the other is the anode (oxidation).
$$E°_{\text{cell}} = E°_{\text{cathode}} - E°_{\text{anode}},\qquad \Delta G° = -nFE°_{\text{cell}},\qquad E°_{\text{cell}} = \frac{0.0591}{n}\log K\ (298\ \text{K})$$
A positive $E°_{\text{cell}}$ means the cell reaction is spontaneous under standard conditions.

**Nernst equation** at 298 K, for the cell reaction with reaction quotient $Q$:
$$E = E° - \frac{0.0591}{n}\log Q$$
Solids and pure liquids do not appear in $Q$. Concentration cells have $E° = 0$, and their emf comes entirely from $\log Q$.

<svg viewBox="0 0 440 190" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <defs><marker id="ah-ec" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1f5fbf"/></marker></defs>
  <rect x="40" y="80" width="120" height="90" fill="#e3efff" stroke="#333"/><rect x="280" y="80" width="120" height="90" fill="#fdeaea" stroke="#333"/>
  <rect x="90" y="50" width="16" height="100" fill="#9aa4b4" stroke="#333"/><rect x="334" y="50" width="16" height="100" fill="#c9a36b" stroke="#333"/>
  <path d="M130 90 v-40 h180 v40" fill="none" stroke="#555" stroke-width="10" opacity="0.35"/>
  <text x="180" y="44" fill="#555">salt bridge</text>
  <line x1="98" y1="50" x2="98" y2="20" stroke="#333"/><line x1="342" y1="50" x2="342" y2="20" stroke="#333"/>
  <line x1="98" y1="20" x2="342" y2="20" stroke="#333"/>
  <line x1="140" y1="20" x2="300" y2="20" stroke="#1f5fbf" stroke-width="2" marker-end="url(#ah-ec)"/>
  <text x="185" y="14" fill="#1f5fbf">electrons: anode → cathode</text>
  <text x="46" y="186" fill="#333">anode (−): Zn → Zn²⁺ + 2e⁻</text>
  <text x="270" y="186" fill="#333">cathode (+): Cu²⁺ + 2e⁻ → Cu</text>
</svg>

## Combining half-cells
To get $E°$ for a new half-reaction, add the **free energies** $-nFE°$, never the potentials. Example: $E°(\text{Fe}^{3+}/\text{Fe}^{2+}) = 3E°(\text{Fe}^{3+}/\text{Fe}) - 2E°(\text{Fe}^{2+}/\text{Fe})$.

## Electrolysis
Faraday: $m = \frac{M}{nF}It$. The same charge through cells in series deposits masses in the ratio of their equivalent masses. 1 F = 96500 C = 1 mol of electrons.

## Conductance
- $\kappa = \frac{G^*}{R}$ with cell constant $G^* = l/A$. Molar conductivity $\Lambda_m = \frac{1000\,\kappa}{c}$ (S cm² mol⁻¹, $c$ in mol/L).
- Strong electrolytes: $\Lambda_m = \Lambda_m° - A\sqrt c$. Weak electrolytes rise steeply on dilution; get $\Lambda_m°$ from Kohlrausch: $\Lambda_m° = \nu_+\lambda_+° + \nu_-\lambda_-°$. Degree of dissociation $\alpha = \Lambda_m/\Lambda_m°$.
- A sparingly soluble salt: solubility $s = \frac{1000\,\kappa}{\Lambda_m°}$, then $K_{sp}$ from $s$.

## Traps
- Multiplying a half-reaction by a number does **not** multiply its $E°$ (an intensive quantity).
- The $n$ in the Nernst equation is the number of electrons in the balanced overall reaction.
- $\kappa$ falls on dilution (fewer ions per volume) while $\Lambda_m$ rises.
