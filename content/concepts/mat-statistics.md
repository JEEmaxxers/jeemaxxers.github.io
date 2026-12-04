## The two sums
For $n$ observations, keep $S_1 = \sum x_i$ and $S_2 = \sum x_i^2$:
$$\bar x = \frac{S_1}{n},\qquad \sigma^2 = \frac{S_2}{n} - \bar x^2.$$
- Frequency data: replace the sums by $\sum f_ix_i$ and $\sum f_ix_i^2$ with $n = \sum f_i$. For class intervals use the class marks.
- Adding a constant to every observation shifts the mean but leaves $\sigma$ unchanged. Multiplying by $k$ scales the mean by $k$, $\sigma$ by $|k|$ and the variance by $k^2$.
- Correcting wrong entries: fix $S_1$ and $S_2$, then recompute.
- Missing observations: two unknowns come from $\sum x$ and $\sum x^2$ — you get their sum and sum of squares, hence the pair.

<svg viewBox="0 0 420 160" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <line x1="30" y1="130" x2="400" y2="130" stroke="#333"/>
  <path d="M40 128 C 120 126, 150 30, 215 30 S 310 126, 390 128" fill="none" stroke="#1f5fbf" stroke-width="2.5"/>
  <line x1="215" y1="30" x2="215" y2="130" stroke="#c62828" stroke-dasharray="4 3"/><text x="206" y="148" fill="#c62828">x̄</text>
  <line x1="165" y1="90" x2="265" y2="90" stroke="#2e7d32" stroke-width="2"/><text x="270" y="94" fill="#2e7d32">±σ</text>
  <text x="30" y="20" fill="#555">σ measures spread about the mean; shifting data moves x̄, not σ</text>
</svg>

## Combining two groups
$$\bar x = \frac{n_1\bar x_1 + n_2\bar x_2}{n_1 + n_2},\qquad \sigma^2 = \frac{n_1\sigma_1^2 + n_2\sigma_2^2}{n_1 + n_2} + \frac{n_1n_2(\bar x_1 - \bar x_2)^2}{(n_1 + n_2)^2}$$
(or simply add the $S_1$ and $S_2$ of the groups).

## Other measures
- Mean deviation about $a$: $\frac1n\sum|x_i - a|$ — smallest about the median.
- Median for grouped data: $l + \frac{N/2 - F}{f}h$. Coefficient of variation $\frac{\sigma}{\bar x}\times100$ compares consistency.
- The first $n$ natural numbers have variance $\frac{n^2 - 1}{12}$.

## Traps
- Variance uses $n$ in the denominator here (population form), as in the syllabus.
- Standard deviation is never negative, and variance is in squared units.
- The mean deviation needs absolute values, and it is taken about the stated centre (mean or median).
