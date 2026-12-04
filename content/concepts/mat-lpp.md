## The method
1. Write the decision variables and constraints ($ax + by \le c$, $x, y \ge 0$).
2. Draw each boundary line (intercepts $\frac ca$ and $\frac cb$) and pick the correct side with a test point, usually the origin.
3. The **feasible region** is the intersection of all half-planes. Find its corners by solving pairs of boundary lines.
4. Evaluate $Z = px + qy$ at each corner. The largest value is the maximum, the smallest the minimum.
5. If two adjacent corners give the same optimal value, every point on the edge joining them is optimal.
6. **Unbounded region:** an optimum may not exist. Check by drawing $Z$ = (candidate value) and seeing whether the region reaches beyond it on the improving side.

<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="40" y1="170" x2="400" y2="170" stroke="#333"/><line x1="40" y1="170" x2="40" y2="15" stroke="#333"/>
  <text x="392" y="188" fill="#555">x</text><text x="24" y="24" fill="#555">y</text>
  <polygon points="40,170 240,170 180,90 40,50" fill="#1f5fbf" fill-opacity="0.18" stroke="#1f5fbf" stroke-width="2"/>
  <line x1="40" y1="50" x2="300" y2="140" stroke="#999" stroke-dasharray="4 3"/><line x1="120" y1="10" x2="260" y2="197" stroke="#999" stroke-dasharray="4 3"/>
  <g fill="#c62828"><circle cx="40" cy="170" r="4"/><circle cx="240" cy="170" r="4"/><circle cx="180" cy="90" r="4"/><circle cx="40" cy="50" r="4"/></g>
  <text x="248" y="166" fill="#c62828">A</text><text x="186" y="86" fill="#c62828">B</text><text x="46" y="46" fill="#c62828">C</text><text x="46" y="164" fill="#c62828">O</text>
  <text x="270" y="60" fill="#555">evaluate Z at O, A, B, C</text>
</svg>

## Traps
- "At least" constraints ($\ge$) shade away from the origin.
- Forgetting the non-negativity constraints $x, y \ge 0$.
- For integer answers (items, people) the corner may not be an integer point — the question will say if integers are required.
