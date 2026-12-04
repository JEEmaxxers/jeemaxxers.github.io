## Definitions
- $P(A\mid B) = \dfrac{P(A\cap B)}{P(B)}$ — restrict the sample space to $B$.
- Independent events: $P(A\cap B) = P(A)P(B)$, equivalently $P(A\mid B) = P(A)$. Independent is **not** the same as mutually exclusive: exclusive events with non-zero probabilities are always dependent.
- $P(\text{at least one}) = 1 - P(\text{none})$ — usually the fastest route.

## Total probability and Bayes
If $E_1, \dots, E_n$ are mutually exclusive and exhaustive causes:
$$P(A) = \sum_i P(E_i)P(A\mid E_i),\qquad P(E_k\mid A) = \frac{P(E_k)P(A\mid E_k)}{\sum_i P(E_i)P(A\mid E_i)}.$$

<svg viewBox="0 0 440 190" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <circle cx="30" cy="95" r="5" fill="#333"/>
  <line x1="30" y1="95" x2="160" y2="40" stroke="#555"/><line x1="30" y1="95" x2="160" y2="95" stroke="#555"/><line x1="30" y1="95" x2="160" y2="150" stroke="#555"/>
  <text x="70" y="52" fill="#1f5fbf">2/5</text><text x="80" y="90" fill="#1f5fbf">1/5</text><text x="70" y="140" fill="#1f5fbf">2/5</text>
  <text x="166" y="44">bus</text><text x="166" y="99">scooter</text><text x="166" y="154">car</text>
  <line x1="210" y1="40" x2="320" y2="40" stroke="#c62828"/><text x="244" y="34" fill="#c62828">late 1/5</text>
  <line x1="230" y1="95" x2="320" y2="95" stroke="#c62828"/><text x="248" y="89" fill="#c62828">late 1/3</text>
  <line x1="200" y1="150" x2="320" y2="150" stroke="#c62828"/><text x="240" y="144" fill="#c62828">late 1/4</text>
  <text x="326" y="44">12/150</text><text x="326" y="99">10/150</text><text x="326" y="154">15/150</text>
  <text x="200" y="184" fill="#555">P(late) = 37/150;  P(bus | late) = 12/37</text>
</svg>

## Binomial distribution
$n$ independent trials, success probability $p$: $P(X = r) = \binom nrp^rq^{n - r}$, with mean $np$ and variance $npq$. Use $1 - P(X = 0)$ for "at least one success".

## Traps
- $P(A\mid B) \ne P(B\mid A)$ — Bayes is exactly the tool for reversing the condition.
- Drawing **without** replacement makes the draws dependent; update the counts after each draw.
- "Given that at least one is a boy" and "given that the elder is a boy" are different conditions.
