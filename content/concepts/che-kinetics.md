## Rate laws
Rate $= k[\text{A}]^x[\text{B}]^y$. The order $x + y$ is found by experiment (initial rates, or which plot is linear). The units of $k$ are $(\text{mol L}^{-1})^{1 - n}\,\text{s}^{-1}$. Molecularity applies only to elementary steps; the slowest step sets the rate.

## Integrated forms
| Order | Integrated law | Linear plot | $t_{1/2}$ |
|---|---|---|---|
| 0 | $[\text{A}] = [\text{A}]_0 - kt$ | $[\text{A}]$ vs $t$ | $\frac{[\text{A}]_0}{2k}$ (∝ $[\text{A}]_0$) |
| 1 | $k = \frac{2.303}t\log\frac{[\text{A}]_0}{[\text{A}]}$ | $\ln[\text{A}]$ vs $t$ | $\frac{0.693}{k}$ (constant) |
| 2 | $\frac1{[\text{A}]} - \frac1{[\text{A}]_0} = kt$ | $\frac1{[\text{A}]}$ vs $t$ | $\frac1{k[\text{A}]_0}$ |

In general $t_{1/2} \propto [\text{A}]_0^{1 - n}$. A zero-order reaction finishes completely at $t = 2t_{1/2}$; a first-order one never quite finishes ($t_{99.9\%} \approx 10\,t_{1/2}$).

<svg viewBox="0 0 420 170" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="40" y1="150" x2="200" y2="150" stroke="#333"/><line x1="40" y1="150" x2="40" y2="20" stroke="#333"/>
  <text x="150" y="166" fill="#555">[A]₀</text><text x="10" y="30" fill="#555">t½</text>
  <line x1="40" y1="150" x2="190" y2="40" stroke="#1f5fbf" stroke-width="2"/><text x="120" y="80" fill="#1f5fbf">zero order</text>
  <line x1="40" y1="100" x2="190" y2="100" stroke="#c62828" stroke-width="2"/><text x="120" y="96" fill="#c62828">first order</text>
  <path d="M60 30 C 80 90, 120 120, 190 130" fill="none" stroke="#2e7d32" stroke-width="2"/><text x="120" y="140" fill="#2e7d32">second</text>
  <text x="230" y="60" fill="#333">First-order gas reaction A → B + C at fixed V:</text>
  <text x="230" y="84" fill="#333">k = (2.303/t) log[p₀ / (2p₀ − p_t)]</text>
  <text x="230" y="120" fill="#333">Arrhenius: log(k₂/k₁) = Ea/(2.303R) (1/T₁ − 1/T₂)</text>
</svg>

## Temperature and catalysts
$k = Ae^{-E_a/RT}$, so a plot of $\ln k$ against $1/T$ has slope $-E_a/R$. With $E_a$ near 50 kJ/mol, a 10 K rise near room temperature roughly doubles $k$. A catalyst lowers $E_a$ for both directions and doesn't change $\Delta H$ or $K$.

## Traps
- For the reaction $2\text{A} \to$ products, check whether the given rate is $-\frac{d[\text{A}]}{dt}$ or $-\frac12\frac{d[\text{A}]}{dt}$.
- The half-life is constant only for first order; a plot of $t_{1/2}$ against $[\text{A}]_0$ identifies the order.
- Radioactive decay is first order: the same formulas apply.
