## Core idea
SHM means $a = -\omega^2x$. The solution is $x = A\sin(\omega t + \phi)$, so
$$v = \omega\sqrt{A^2 - x^2},\qquad a_{\max} = \omega^2A,\qquad T = \frac{2\pi}\omega.$$
To find $\omega$ for a new system, displace it slightly by $x$, write the net restoring force $F = -k_{\text{eff}}x$ (or torque $\tau = -\kappa\theta$), and read off $\omega^2 = k_{\text{eff}}/m$ (or $\kappa/I$).

<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="30" y1="90" x2="400" y2="90" stroke="#999"/>
  <path d="M30 90 C 60 20, 100 20, 130 90 S 200 160, 230 90 S 300 20, 330 90 S 370 160, 400 90" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <text x="68" y="18" fill="#1f5fbf">x = A sin ωt</text>
  <line x1="80" y1="30" x2="80" y2="90" stroke="#c62828" stroke-dasharray="3 3"/><text x="86" y="62" fill="#c62828">A</text>
  <line x1="30" y1="170" x2="230" y2="170" stroke="#555"/><text x="118" y="164" fill="#555">T</text>
  <text x="250" y="140" fill="#555">v max at x = 0, a max at x = ±A</text>
</svg>

## Standard systems
- Spring–mass: $T = 2\pi\sqrt{m/k}$ (horizontal or vertical — gravity only shifts the equilibrium).
- Springs in series: $\frac1k = \frac1{k_1} + \frac1{k_2}$. In parallel: $k = k_1 + k_2$. Cutting a spring to $1/n$ of its length multiplies $k$ by $n$.
- Simple pendulum: $T = 2\pi\sqrt{l/g_{\text{eff}}}$ — in a lift $g \pm a$, in a horizontally accelerating car $\sqrt{g^2 + a^2}$.
- Physical pendulum: $T = 2\pi\sqrt{\frac{I}{mgd}}$, with $d$ the distance from the pivot to the centre of mass.
- Liquid in a U-tube: $T = 2\pi\sqrt{\frac{L}{2g}}$ ($L$ = total length of liquid column). A floating block: $T = 2\pi\sqrt{h/g}$ ($h$ = depth submerged).

## Energy and phase
$E = \frac12kA^2$, $K = \frac12k(A^2 - x^2)$, $U = \frac12kx^2$. $K = U$ at $x = \frac{A}{\sqrt2}$. Use the phase to get times: from the mean position to $A/2$ takes $T/12$; from $A/2$ to the extreme takes $T/6$; from the extreme to $A/\sqrt2$ takes $T/8$.

## Traps
- $K$ and $U$ oscillate at **twice** the frequency of $x$.
- A vertical spring's period does not involve $g$, but a pendulum's does.
- Two SHMs of the same frequency add with phasor rules: $A = \sqrt{A_1^2 + A_2^2 + 2A_1A_2\cos\phi}$.
