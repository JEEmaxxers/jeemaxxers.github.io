## A reliable method
1. Isolate each body and draw every force on it: weight, normal force, tension, friction, applied forces.
2. Choose axes along the likely motion (along and perpendicular to an incline).
3. Write $\sum F = ma$ for each body along each axis.
4. Add the **constraint**: an inextensible string gives connected bodies accelerations of equal size; a block that does not lift off has zero acceleration perpendicular to its surface.
5. Solve, then check the assumptions (did the string stay taut? was friction really static?).

<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="13">
  <defs><marker id="ah-fr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#1f5fbf"/></marker></defs>
  <polygon points="30,190 370,190 370,40" fill="#eef1f6" stroke="#555"/>
  <g transform="rotate(-23.8 200 116)">
    <rect x="170" y="86" width="60" height="30" fill="#fff" stroke="#333"/>
  </g>
  <line x1="200" y1="102" x2="200" y2="172" stroke="#c62828" stroke-width="2" marker-end="url(#ah-fr)"/>
  <text x="206" y="170" fill="#c62828">mg</text>
  <line x1="200" y1="102" x2="171" y2="37" stroke="#1f5fbf" stroke-width="2" marker-end="url(#ah-fr)"/>
  <text x="150" y="36" fill="#1f5fbf">N = mg cos θ</text>
  <line x1="214" y1="96" x2="268" y2="72" stroke="#2e7d32" stroke-width="2" marker-end="url(#ah-fr)"/>
  <text x="258" y="62" fill="#2e7d32">f (up the slope</text>
  <text x="258" y="77" fill="#2e7d32">if it tends to slide down)</text>
  <path d="M80 190 A50 50 0 0 0 75.7 169.8" fill="none" stroke="#777"/>
  <text x="86" y="184" fill="#555">θ</text>
</svg>

## Friction, precisely
- **Static friction** takes whatever value (0 up to $\mu_sN$) keeps the surfaces from slipping. Its direction opposes the *tendency* to slip. Never write $f = \mu_sN$ unless the body is on the verge of slipping.
- **Kinetic friction** $f_k = \mu_kN$ opposes the *relative* velocity of the surfaces.
- On an incline, a block stays at rest if $\tan\theta \le \mu_s$. When it slides down, $a = g(\sin\theta - \mu_k\cos\theta)$.
- The normal force is not always $mg$. It changes on an incline ($mg\cos\theta$), in an accelerating lift ($m(g + a)$), and when a pull has a vertical component.

## Stacked blocks: do they move together?
Assume they share one acceleration $a$. Find the friction the upper block needs for that $a$ and compare it with $\mu_sN$. If it needs more, they slip. Then use kinetic friction and give each block its own acceleration.

## Traps
- Friction can point *forward*. The upper block of a stack is dragged along by friction when the lower block is pulled.
- Tension is the same on both sides only for a light string over a light, frictionless pulley.
- A pseudo-force ($-m\vec a_0$) belongs only in an accelerating frame — never mix it into a ground-frame equation.
- In a pulley system, count string segments: a movable pulley held by two segments moves at half the speed of the free end.
