## Core idea
Light from two coherent sources $S_1$, $S_2$ (a distance $d$ apart) reaches a point $P$ on a screen at distance $D$. The two paths differ by
$$\Delta x = S_2P - S_1P \approx d\sin\theta \approx \frac{yd}{D}\quad(\text{small angles})$$
and the phase difference is $\phi = \frac{2\pi}{\lambda}\Delta x$.
- Bright fringe: $\Delta x = n\lambda$, at $y_n = \frac{n\lambda D}{d}$.
- Dark fringe: $\Delta x = (n - \tfrac12)\lambda$.
- Fringe width (bright-to-bright spacing): $\beta = \frac{\lambda D}d$.

<svg viewBox="0 0 440 210" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="60" y1="20" x2="60" y2="88" stroke="#333" stroke-width="3"/>
  <line x1="60" y1="96" x2="60" y2="114" stroke="#333" stroke-width="3"/>
  <line x1="60" y1="122" x2="60" y2="190" stroke="#333" stroke-width="3"/>
  <text x="38" y="92" fill="#555">S₁</text><text x="38" y="128" fill="#555">S₂</text>
  <line x1="380" y1="15" x2="380" y2="195" stroke="#333" stroke-width="2"/>
  <line x1="60" y1="92" x2="380" y2="50" stroke="#1f5fbf"/>
  <line x1="60" y1="118" x2="380" y2="50" stroke="#1f5fbf"/>
  <line x1="60" y1="105" x2="380" y2="105" stroke="#999" stroke-dasharray="4 4"/>
  <line x1="60" y1="118" x2="67" y2="92" stroke="#c62828"/>
  <text x="70" y="112" fill="#c62828">d sin θ</text>
  <circle cx="380" cy="50" r="3" fill="#c62828"/><text x="388" y="54" fill="#555">P (height y)</text>
  <text x="388" y="109" fill="#555">O (central bright)</text>
  <text x="200" y="200" fill="#555">D</text>
  <g fill="#1f5fbf" opacity="0.8">
    <rect x="410" y="95" width="16" height="20"/><rect x="410" y="65" width="16" height="12"/><rect x="410" y="133" width="16" height="12"/>
    <rect x="410" y="37" width="16" height="10"/><rect x="410" y="163" width="16" height="10"/>
  </g>
  <text x="400" y="200" fill="#555">fringes</text>
</svg>

## Intensity
With equal slit intensities $I_0$: $I = 4I_0\cos^2\frac\phi2$. Unequal: $I = I_1 + I_2 + 2\sqrt{I_1I_2}\cos\phi$, and the minima are no longer dark: $\frac{I_{\max}}{I_{\min}} = \left(\frac{\sqrt{I_1} + \sqrt{I_2}}{\sqrt{I_1} - \sqrt{I_2}}\right)^2$.

## What changes the pattern
- A thin sheet (thickness $t$, index $\mu$) over one slit adds optical path $(\mu - 1)t$. The whole pattern shifts towards that slit by $\frac{(\mu - 1)tD}{d}$, and $\beta$ is unchanged.
- The apparatus immersed in a liquid: $\lambda \to \lambda/\mu$, so $\beta \to \beta/\mu$.
- White light: a white central fringe with coloured fringes either side (violet nearer the centre).

## Traps
- $\Delta x \approx yd/D$ only for small angles. Near $\theta = 90°$ use $d\sin\theta$ and count the maxima: $n_{\max} = \lfloor d/\lambda \rfloor$.
- $\cos^2(\phi/2) = 1/4$ has two solutions per cycle ($\phi = 2\pi/3$ and $4\pi/3$) — check which the geometry allows.
- Moving the source slit off-axis shifts the central fringe the opposite way; it does not change $\beta$.
