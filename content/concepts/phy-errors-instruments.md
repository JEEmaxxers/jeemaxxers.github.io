## Dimensional analysis
Every term in a valid equation has the same dimensions. Use it to check formulas, find the dimensions of constants, and build relations up to a dimensionless factor (e.g. the period of a pendulum $\propto\sqrt{l/g}$).
- Handy: $[E] = ML^2T^{-2}$, $[P] = ML^2T^{-3}$, $[h] = ML^2T^{-1}$ (same as angular momentum), $[\varepsilon_0E^2] = ML^{-1}T^{-2}$ (energy density), $[RC] = [L/R] = T$.
- To find exponents, write $Q = a^xb^yc^z$ and equate powers of M, L, T (and A).
- Limits: it cannot give dimensionless constants, and it cannot handle sums of different-dimension terms, trigonometric or exponential functions.

## Errors
- Absolute errors add for sums and differences: $\Delta(A \pm B) = \Delta A + \Delta B$.
- For $Z = \frac{A^aB^b}{C^c}$: $\frac{\Delta Z}{Z} = a\frac{\Delta A}{A} + b\frac{\Delta B}{B} + c\frac{\Delta C}{C}$ (maximum error). The quantity with the highest power contributes most.
- The least count sets the error of a single reading. Round the final answer to the significant figures of the least precise measurement.

<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="11">
  <line x1="20" y1="50" x2="400" y2="50" stroke="#333"/>
  <g stroke="#333">
    <line x1="40" y1="30" x2="40" y2="50"/><line x1="70" y1="38" x2="70" y2="50"/><line x1="100" y1="38" x2="100" y2="50"/><line x1="130" y1="38" x2="130" y2="50"/>
    <line x1="160" y1="30" x2="160" y2="50"/><line x1="190" y1="38" x2="190" y2="50"/><line x1="220" y1="38" x2="220" y2="50"/><line x1="250" y1="38" x2="250" y2="50"/>
    <line x1="280" y1="30" x2="280" y2="50"/><line x1="310" y1="38" x2="310" y2="50"/><line x1="340" y1="38" x2="340" y2="50"/><line x1="370" y1="38" x2="370" y2="50"/>
  </g>
  <text x="36" y="24">0</text><text x="156" y="24">4</text><text x="276" y="24">8 mm</text>
  <rect x="112" y="52" width="245" height="30" fill="#e3efff" stroke="#1f5fbf"/>
  <g stroke="#1f5fbf">
    <line x1="112" y1="52" x2="112" y2="72"/><line x1="139" y1="52" x2="139" y2="64"/><line x1="166" y1="52" x2="166" y2="64"/><line x1="193" y1="52" x2="193" y2="64"/>
    <line x1="220" y1="52" x2="220" y2="72"/><line x1="247" y1="52" x2="247" y2="64"/><line x1="274" y1="52" x2="274" y2="64"/><line x1="301" y1="52" x2="301" y2="64"/>
    <line x1="328" y1="52" x2="328" y2="64"/><line x1="355" y1="52" x2="355" y2="72"/>
  </g>
  <text x="108" y="96" fill="#1f5fbf">vernier 0</text>
  <text x="214" y="96" fill="#c62828">4th division coincides</text>
  <text x="20" y="122" fill="#555">10 VSD = 9 MSD → LC = 1 MSD − 1 VSD = 0.1 mm</text>
  <text x="20" y="140" fill="#555">reading = 2 mm (main scale before vernier 0) + 4 × 0.1 mm = 2.4 mm (minus any zero error)</text>
</svg>

## Instruments
- **Vernier callipers:** $\text{LC} = 1\ \text{MSD} - 1\ \text{VSD}$. If the vernier zero is to the right of the main-scale zero when the jaws are closed, the zero error is positive and is subtracted from readings.
- **Screw gauge:** $\text{LC} = \frac{\text{pitch}}{\text{circular divisions}}$. Reading = main scale + circular reading × LC − zero error.
- **Simple pendulum:** $g = \frac{4\pi^2l}{T^2}$, so $\frac{\Delta g}{g} = \frac{\Delta l}{l} + 2\frac{\Delta T}{T}$. Time many oscillations to shrink $\Delta T$.

## Traps
- Zero error keeps its sign: subtract a positive error, add back a negative one.
- $\frac{\Delta Z}{Z}$ uses the power's magnitude — a quantity in the denominator still adds its error.
- Percentage error of a square root is half the percentage error of the quantity.
