## Toolkit
- Compound angles: $\sin(A \pm B)$, $\cos(A \pm B)$, $\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}$.
- Double/triple: $\cos2A = 1 - 2\sin^2A = 2\cos^2A - 1$, $\sin3A = 3\sin A - 4\sin^3A$, $\cos3A = 4\cos^3A - 3\cos A$.
- Sum ↔ product: $\sin C + \sin D = 2\sin\frac{C + D}2\cos\frac{C - D}2$ and $2\cos A\cos B = \cos(A + B) + \cos(A - B)$.
- Harmonic form: $a\sin\theta + b\cos\theta = \sqrt{a^2 + b^2}\sin(\theta + \phi)$, so its range is $[-\sqrt{a^2 + b^2}, \sqrt{a^2 + b^2}]$.
- Product pattern: $\sin\theta\sin(60° - \theta)\sin(60° + \theta) = \frac14\sin3\theta$ (and the same for cos and tan).

## General solutions
$$\sin x = \sin\alpha \Rightarrow x = n\pi + (-1)^n\alpha,\quad \cos x = \cos\alpha \Rightarrow x = 2n\pi \pm \alpha,\quad \tan x = \tan\alpha \Rightarrow x = n\pi + \alpha$$
$\sin^2x = \sin^2\alpha$ (or the same with cos or tan) $\Rightarrow x = n\pi \pm \alpha$.

<svg viewBox="0 0 440 170" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="20" y1="90" x2="420" y2="90" stroke="#333"/>
  <path d="M20 90 C 45 30, 70 30, 95 90 S 145 150, 170 90 S 220 30, 245 90 S 295 150, 320 90 S 370 30, 395 90" fill="none" stroke="#1f5fbf" stroke-width="2"/>
  <line x1="20" y1="60" x2="420" y2="60" stroke="#c62828" stroke-dasharray="5 4"/><text x="370" y="54" fill="#c62828">y = k</text>
  <circle cx="37" cy="60" r="3.5" fill="#c62828"/><circle cx="78" cy="60" r="3.5" fill="#c62828"/>
  <circle cx="187" cy="60" r="3.5" fill="#c62828"/><circle cx="228" cy="60" r="3.5" fill="#c62828"/>
  <circle cx="337" cy="60" r="3.5" fill="#c62828"/><circle cx="378" cy="60" r="3.5" fill="#c62828"/>
  <text x="20" y="165" fill="#555">Counting solutions = counting intersections of y = sin x with y = k over the interval</text>
</svg>

## Counting solutions in an interval
1. Reduce to the form $f(x) = k$ or factorise into (…)(…) = 0.
2. Write the general solution, then list the values of $n$ that land inside the interval.
3. Remove values where the original expression is undefined (tan, sec, a denominator) and any extra roots created by squaring.
4. When a parameter must make the equation solvable, find the **range** of the other side.

## Traps
- Cancelling $\sin x$ from both sides loses the solutions $\sin x = 0$.
- Squaring both sides introduces extra roots — substitute back.
- $\cos x = \frac12$ has two solutions per $2\pi$, not one.
