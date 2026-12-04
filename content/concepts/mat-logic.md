## Connectives
| $p$ | $q$ | $p\land q$ | $p\lor q$ | $p\to q$ | $p\leftrightarrow q$ |
|---|---|---|---|---|---|
| T | T | T | T | T | T |
| T | F | F | T | F | F |
| F | T | F | T | T | F |
| F | F | F | F | T | T |

An implication is false only when a true premise leads to a false conclusion.

## Equivalences to use
- $p\to q \equiv \neg p\lor q \equiv \neg q\to\neg p$ (the contrapositive). The converse $q\to p$ and the inverse $\neg p\to\neg q$ are equivalent to each other, not to the original.
- De Morgan: $\neg(p\land q) \equiv \neg p\lor\neg q$ and $\neg(p\lor q) \equiv \neg p\land\neg q$.
- Negating an implication: $\neg(p\to q) \equiv p\land\neg q$.
- Distributive and absorption laws: $p\lor(p\land q) \equiv p$ and $p\land(p\lor q) \equiv p$.
- Quantifiers: $\neg(\forall x\,P(x)) \equiv \exists x\,\neg P(x)$ and $\neg(\exists x\,P(x)) \equiv \forall x\,\neg P(x)$.
- A **tautology** is always true ($p\lor\neg p$). A **contradiction** is always false ($p\land\neg p$).

<svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">
  <circle cx="160" cy="80" r="55" fill="#1f5fbf" fill-opacity="0.18" stroke="#1f5fbf"/><circle cx="240" cy="80" r="55" fill="#c62828" fill-opacity="0.18" stroke="#c62828"/>
  <text x="120" y="84" fill="#1f5fbf">p</text><text x="276" y="84" fill="#c62828">q</text><text x="192" y="84" fill="#333">p ∧ q</text>
  <text x="10" y="146" fill="#555">p ∨ q = both circles; ¬(p ∧ q) = everything outside the overlap = ¬p ∨ ¬q</text>
</svg>

## Traps
- "If it rains, the ground is wet" does not mean "if the ground is wet, it rained" (the converse).
- In Boolean-algebra style, $\lor$ corresponds to OR (+) and $\land$ to AND (·) — the same identities as logic gates.
- Check a claimed tautology with the single row that could falsify it, instead of writing the whole table.
