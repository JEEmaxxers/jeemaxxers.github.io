## Representing a line
Through point $A(x_1, y_1, z_1)$ with direction ratios $(a, b, c)$:
$$\frac{x - x_1}a = \frac{y - y_1}b = \frac{z - z_1}c = \lambda \iff (x, y, z) = (x_1 + a\lambda,\ y_1 + b\lambda,\ z_1 + c\lambda)$$
In vector form, $\vec r = \vec a + \lambda\vec b$. The angle between two lines: $\cos\theta = \frac{|\vec b_1\cdot\vec b_2|}{|\vec b_1||\vec b_2|}$.

## Foot of the perpendicular and image
For a point $P$ and a line, take the general point $Q(\lambda)$ of the line and solve $\vec{PQ}\cdot\vec b = 0$ for $\lambda$. Then $Q$ is the foot, the distance is $|PQ|$, and the image of $P$ is $2Q - P$.

<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="20" y1="150" x2="400" y2="40" stroke="#1f5fbf" stroke-width="2"/>
  <text x="350" y="40" fill="#1f5fbf">line: A + λb</text>
  <circle cx="150" cy="40" r="4" fill="#c62828"/><text x="130" y="30" fill="#c62828">P</text>
  <circle cx="190" cy="101" r="4" fill="#333"/><text x="198" y="118" fill="#333">Q (foot)</text>
  <line x1="150" y1="40" x2="230" y2="162" stroke="#999" stroke-dasharray="4 3"/>
  <circle cx="230" cy="162" r="4" fill="#6a1b9a"/><text x="238" y="168" fill="#6a1b9a">P′ = 2Q − P (image)</text>
  <text x="20" y="176" fill="#555">PQ · b = 0 fixes λ</text>
</svg>

## Two lines
- **Skew lines:** $SD = \dfrac{|(\vec a_2 - \vec a_1)\cdot(\vec b_1\times\vec b_2)|}{|\vec b_1\times\vec b_2|}$. The lines intersect (are coplanar) iff this is zero.
- **Parallel lines** ($\vec b_1 \parallel \vec b_2$): $d = \dfrac{|(\vec a_2 - \vec a_1)\times\vec b|}{|\vec b|}$.
- **Point of intersection:** equate the general points and solve two equations for the two parameters. Check the third equation — if it fails, the lines are skew.
- A line perpendicular to two lines has direction $\vec b_1\times\vec b_2$.

## Planes (JEE Advanced, MHT-CET)
$ax + by + cz + d = 0$ has normal $(a, b, c)$. Distance from a point: $\frac{|ax_1 + by_1 + cz_1 + d|}{\sqrt{a^2 + b^2 + c^2}}$. A line meets a plane where its general point satisfies the plane's equation.

## Traps
- Direction ratios can be scaled freely, but the fixed point cannot be scaled.
- A line written as $\frac{x - 1}{2} = \frac{y + 1}{-3} = z$ has direction $(2, -3, 1)$: the missing denominator is 1.
- "Distance along a given direction" means travelling along that direction until you hit the line, not the perpendicular distance.
