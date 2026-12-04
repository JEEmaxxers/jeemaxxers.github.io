## p–n junction diode
Doping creates a p-side (holes) and an n-side (electrons). Diffusion across the junction leaves a **depletion layer** of fixed ions and a barrier potential.
- **Forward bias** (p to +) lowers the barrier, and current rises steeply once the knee voltage is passed (~0.7 V for Si).
- **Reverse bias** widens the depletion layer. Only a tiny, nearly constant minority-carrier current flows until breakdown.
- The depletion layer extends further into the more lightly doped side (charge balance $N_Ax_p = N_Dx_n$).
- Ideal-diode questions: replace a forward-biased diode by a wire and a reverse-biased one by a gap. Then check the assumed biasing.

## Rectifiers and the Zener regulator
- A half-wave rectifier passes one half of each cycle (output frequency = $f$). A full-wave rectifier passes both halves (ripple frequency $2f$).
- A Zener diode in reverse breakdown keeps its voltage at $V_Z$. With series resistor $R_s$: $I_s = \frac{V_{\text{in}} - V_Z}{R_s}$ and $I_Z = I_s - I_L$. The Zener regulates only while $I_Z > 0$ and $V_ZI_Z$ stays within its power rating.
- LED: photon energy ≈ band gap, $E_g = \frac{hc}\lambda$.

<svg viewBox="0 0 440 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <text x="10" y="20" fill="#555">Common gate symbols and outputs</text>
  <path d="M20 40 h24 a18 18 0 0 1 0 36 h-24 z" fill="#fff" stroke="#333"/><text x="22" y="98" fill="#333">AND: AB</text>
  <path d="M120 40 q14 18 0 36 q34 0 50 -18 q-16 -18 -50 -18 z" fill="#fff" stroke="#333"/><text x="120" y="98" fill="#333">OR: A + B</text>
  <path d="M230 40 l32 18 l-32 18 z" fill="#fff" stroke="#333"/><circle cx="266" cy="58" r="4" fill="#fff" stroke="#333"/><text x="224" y="98" fill="#333">NOT: Ā</text>
  <path d="M320 40 h24 a18 18 0 0 1 0 36 h-24 z" fill="#fff" stroke="#333"/><circle cx="366" cy="58" r="4" fill="#fff" stroke="#333"/><text x="318" y="98" fill="#333">NAND: (AB)‾</text>
  <text x="20" y="130" fill="#555">A bubble = NOT. NAND and NOR are universal: every gate can be built from either one.</text>
</svg>

## Logic gates
- Useful identities: $A + AB = A$, $A + \bar AB = A + B$, $AB + \bar AB = B$, and De Morgan: $\overline{A + B} = \bar A\,\bar B$, $\overline{AB} = \bar A + \bar B$.
- To analyse a network, label every intermediate wire, write its expression, simplify, and only then build the truth table (or a waveform, time slot by time slot).

## Traps
- A NOT drawn after an OR (a bubble at the output) makes it a NOR — don't miss small circles on inputs either.
- In rectifier questions, check which diodes conduct in each half-cycle separately.
- Reverse current below breakdown is due to minority carriers and is almost independent of voltage.
