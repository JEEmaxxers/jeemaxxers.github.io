## First, react everything
Mixing an acid and a base? Count **millimoles** and let them neutralise completely first. Then look at what is left:

| What remains | Use |
|---|---|
| excess strong acid / base | $[\text{H}^+]$ or $[\text{OH}^-]$ = excess mmol ÷ total volume |
| weak acid only | $[\text{H}^+] = \sqrt{K_ac}$, $\text{pH} = \frac12(\text{p}K_a - \log c)$ |
| weak acid + its salt | buffer: $\text{pH} = \text{p}K_a + \log\frac{[\text{salt}]}{[\text{acid}]}$ |
| salt of weak acid + strong base only | hydrolysis: $\text{pH} = 7 + \frac12(\text{p}K_a + \log c)$ |
| salt of weak acid + weak base | $\text{pH} = 7 + \frac12(\text{p}K_a - \text{p}K_b)$, independent of $c$ |

At exactly half-neutralisation of a weak acid, $[\text{salt}] = [\text{acid}]$, so $\text{pH} = \text{p}K_a$.

<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="50" y1="175" x2="400" y2="175" stroke="#333"/><line x1="50" y1="175" x2="50" y2="15" stroke="#333"/>
  <text x="300" y="194" fill="#555">volume of NaOH added</text><text x="20" y="24" fill="#555">pH</text>
  <path d="M50 140 C 90 110, 150 105, 200 100 C 240 96, 255 80, 262 60 C 268 42, 300 32, 395 28" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <circle cx="156" cy="104" r="4" fill="#c62828"/><text x="110" y="92" fill="#c62828">half-way: pH = pKa</text>
  <line x1="262" y1="60" x2="262" y2="175" stroke="#999" stroke-dasharray="4 4"/><text x="226" y="190" fill="#555">equivalence (pH &gt; 7)</text>
  <text x="70" y="160" fill="#555">buffer region: flat</text>
</svg>

## Solubility product
For $A_xB_y \rightleftharpoons xA^{y+} + yB^{x-}$ with molar solubility $s$: $K_{sp} = x^xy^ys^{x + y}$ (AB: $s^2$, AB₂: $4s^3$, A₂B₃: $108s^5$).
- **Common ion** lowers solubility: for AB in $c$ M of B⁻, $s \approx K_{sp}/c$.
- Precipitation starts when the ionic product exceeds $K_{sp}$.
- Compare solubilities through $s$, never directly through $K_{sp}$ when the formulas differ in type.

## Traps
- Very dilute strong acid ($10^{-8}$ M HCl): water's own $10^{-7}$ M H⁺ is not negligible, and the pH is just below 7, not 8.
- The degree of dissociation of a weak acid **increases** on dilution, while $[\text{H}^+]$ decreases.
- Use $K_w = 10^{-14}$ only at 25 °C. At higher temperatures neutral pH is below 7.
- $K_p = K_c(RT)^{\Delta n_g}$ is about gas equilibria; don't mix it into ionic problems.
