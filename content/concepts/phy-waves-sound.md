## Travelling waves
$y = A\sin(kx - \omega t)$ travels along $+x$ with $v = \frac\omega k = f\lambda$. The particle velocity is $\frac{\partial y}{\partial t} = -v\frac{\partial y}{\partial x}$ — slope times wave speed.
- String: $v = \sqrt{T/\mu}$ ($\mu$ = mass per unit length). Gas: $v = \sqrt{\frac{\gamma p}{\rho}} = \sqrt{\frac{\gamma RT}{M}}$ — depends on $\sqrt T$, not on pressure.
- Intensity $I \propto A^2f^2$. Sound level $\beta = 10\log\frac{I}{I_0}$ dB: ten times the intensity adds 10 dB.

## Standing waves
Two equal waves travelling in opposite directions give $y = 2A\sin kx\cos\omega t$: nodes are $\lambda/2$ apart, with antinodes halfway between.

<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="40" y1="50" x2="360" y2="50" stroke="#999"/>
  <path d="M40 50 Q120 10 200 50 Q280 90 360 50" fill="none" stroke="#1f5fbf" stroke-width="2"/>
  <path d="M40 50 Q120 90 200 50 Q280 10 360 50" fill="none" stroke="#1f5fbf" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="370" y="54" fill="#555">string: 2nd harmonic</text>
  <rect x="40" y="110" width="320" height="40" fill="none" stroke="#333"/><line x1="360" y1="110" x2="360" y2="150" stroke="#333" stroke-width="4"/>
  <path d="M40 112 Q200 150 360 130" fill="none" stroke="#c62828" stroke-width="2"/>
  <path d="M40 148 Q200 110 360 130" fill="none" stroke="#c62828" stroke-width="2"/>
  <text x="40" y="170" fill="#c62828">open end: antinode</text><text x="280" y="170" fill="#c62828">closed end: node</text>
  <text x="120" y="186" fill="#555">closed pipe fundamental: L = λ/4</text>
</svg>

- String fixed at both ends, or a pipe open at both ends: $f_n = \frac{nv}{2L}$ — all harmonics.
- Pipe closed at one end: $f = \frac{(2n - 1)v}{4L}$ — odd harmonics only. The end correction adds about $0.3d$ per open end. With a resonance tube, $\lambda = 2(l_2 - l_1)$ cancels it.
- Beats: $f_{\text{beat}} = |f_1 - f_2|$. Loading a tuning fork with wax lowers its frequency; filing raises it.

## Doppler effect (sound)
$$f' = f\,\frac{v \pm v_o}{v \mp v_s}$$
Take the upper signs when the observer and source approach each other. Speeds are measured relative to the air, and a wind simply changes $v$.

## Traps
- Frequency is set by the source and doesn't change when a wave enters a new medium; speed and wavelength do.
- A closed pipe of length $L$ has the same fundamental as an open pipe of length $2L$.
- "Waves in the same direction" add as vectors of phase (interference), not as standing waves.
