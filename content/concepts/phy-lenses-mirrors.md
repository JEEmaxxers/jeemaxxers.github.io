## Sign convention (Cartesian)
Measure every distance from the pole or optical centre. Distances **along** the incident light are positive and those **against** it are negative. Heights above the axis are positive. A real object in front of a lens or mirror therefore has $u < 0$.

## The working formulas
$$\text{mirror: } \frac1v + \frac1u = \frac1f,\quad m = -\frac vu \qquad \text{lens: } \frac1v - \frac1u = \frac1f,\quad m = \frac vu$$
- A concave mirror and a convex lens have $f$ that makes parallel light converge. A convex mirror and a concave lens diverge it.
- Lens-maker's equation: $\frac1f = \left(\frac{n_{\text{lens}}}{n_{\text{medium}}} - 1\right)\left(\frac1{R_1} - \frac1{R_2}\right)$.
- Power $P = 1/f$ (in metres, dioptre). Thin lenses in contact add powers.
- A refracting surface on its own: $\frac{n_2}{v} - \frac{n_1}{u} = \frac{n_2 - n_1}{R}$.

<svg viewBox="0 0 460 200" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <defs><marker id="ah-ln" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker></defs>
  <line x1="10" y1="110" x2="450" y2="110" stroke="#999"/>
  <ellipse cx="230" cy="110" rx="8" ry="80" fill="#e3efff" stroke="#1f5fbf"/>
  <circle cx="170" cy="110" r="3" fill="#555"/><text x="163" y="128" fill="#555">F</text>
  <circle cx="110" cy="110" r="3" fill="#555"/><text x="101" y="128" fill="#555">2F</text>
  <circle cx="290" cy="110" r="3" fill="#555"/><text x="285" y="128" fill="#555">F</text>
  <circle cx="350" cy="110" r="3" fill="#555"/><text x="344" y="128" fill="#555">2F</text>
  <line x1="140" y1="110" x2="140" y2="70" stroke="#c62828" stroke-width="3" marker-end="url(#ah-ln)"/>
  <text x="120" y="64" fill="#c62828">object</text>
  <line x1="140" y1="70" x2="230" y2="70" stroke="#333"/>
  <line x1="230" y1="70" x2="410" y2="190" stroke="#333"/>
  <line x1="140" y1="70" x2="410" y2="190" stroke="#2e7d32"/>
  <line x1="410" y1="110" x2="410" y2="188" stroke="#1f5fbf" stroke-width="3" marker-end="url(#ah-ln)"/>
  <text x="395" y="104" fill="#1f5fbf">image (real, inverted, larger)</text>
  <text x="20" y="190" fill="#555">object between F and 2F → image beyond 2F</text>
</svg>

## Traps
- Substituting magnitudes into the formulas and then attaching signs at the end. Put signed values in from the start.
- A lens in a liquid: $f$ changes, and the lens can even change nature if $n_{\text{medium}} > n_{\text{lens}}$.
- Silvered lens: it acts as a mirror with $\frac1F = \frac2{f_{\text{lens}}} + \frac1{f_{\text{mirror}}}$ (light crosses the lens twice).
- Critical angle applies only from the denser to the rarer medium; $\sin C = n_{\text{rare}}/n_{\text{dense}}$.
- Apparent depth $d/n$ is for near-normal viewing from above.
