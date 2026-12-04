## Products
- $\vec a\cdot\vec b = |\vec a||\vec b|\cos\theta = a_1b_1 + a_2b_2 + a_3b_3$. It is zero iff the vectors are perpendicular. The projection of $\vec a$ on $\vec b$ is $\frac{\vec a\cdot\vec b}{|\vec b|}$.
- $\vec a\times\vec b$ has magnitude $|\vec a||\vec b|\sin\theta$ and is perpendicular to both. The area of a parallelogram is $|\vec a\times\vec b|$, of a triangle half that. $\vec a\times\vec b = -\vec b\times\vec a$.
- $|\vec a \pm \vec b|^2 = |\vec a|^2 + |\vec b|^2 \pm 2\vec a\cdot\vec b$. For equal lengths $|\vec a| = |\vec b| = c$: $|\vec a + \vec b| = 2c\cos\frac\theta2$ and $|\vec a - \vec b| = 2c\sin\frac\theta2$.
- Scalar triple product $[\vec a\,\vec b\,\vec c] = \vec a\cdot(\vec b\times\vec c)$ = volume of the parallelepiped. It is zero iff the vectors are coplanar.
- Vector triple product: $\vec a\times(\vec b\times\vec c) = (\vec a\cdot\vec c)\vec b - (\vec a\cdot\vec b)\vec c$.

<svg viewBox="0 0 420 180" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <defs><marker id="ah-vc" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1f5fbf"/></marker></defs>
  <polygon points="60,150 220,150 290,80 130,80" fill="#e3efff" stroke="#999"/>
  <line x1="60" y1="150" x2="218" y2="150" stroke="#1f5fbf" stroke-width="2.5" marker-end="url(#ah-vc)"/><text x="130" y="168" fill="#1f5fbf">a</text>
  <line x1="60" y1="150" x2="128" y2="82" stroke="#1f5fbf" stroke-width="2.5" marker-end="url(#ah-vc)"/><text x="78" y="110" fill="#1f5fbf">b</text>
  <line x1="60" y1="150" x2="60" y2="30" stroke="#c62828" stroke-width="2.5" marker-end="url(#ah-vc)"/><text x="66" y="36" fill="#c62828">a × b</text>
  <text x="150" y="120" fill="#555">area = |a × b|</text>
  <text x="300" y="60" fill="#555">a × b ⊥ both a and b;</text><text x="300" y="78" fill="#555">right-hand rule</text>
</svg>

## Solving vector equations
- $\vec r\times\vec a = \vec b\times\vec a$ ⇒ $(\vec r - \vec b)\times\vec a = 0$ ⇒ $\vec r = \vec b + \lambda\vec a$. Fix $\lambda$ from a further condition such as $\vec r\cdot\vec c = k$.
- Given $\vec a\times\vec c = \vec b$ and $\vec a\cdot\vec c = k$: cross with $\vec a$ to get $(\vec a\cdot\vec c)\vec a - |\vec a|^2\vec c = \vec a\times\vec b$, then solve for $\vec c$.
- Unit vectors at angle $\theta$: $\hat u\cdot\hat v = \cos\theta$ and $|\hat u\times\hat v| = \sin\theta$.

## Traps
- $\vec a\times\vec b = \vec a\times\vec c$ does not imply $\vec b = \vec c$ — only that $\vec b - \vec c$ is parallel to $\vec a$.
- The cross product is not associative.
- The area of a parallelogram from its **diagonals** is $\frac12|\vec d_1\times\vec d_2|$.
