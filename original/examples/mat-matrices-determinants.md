### 1. One parameter, three different answers

For which $\lambda$ and $\mu$ does
$$x+2y+3z=1,\qquad 2x+5y+7z=3,\qquad 3x+7y+\lambda z=\mu$$
have (a) a unique solution, (b) no solution, (c) infinitely many?

**Solution.** Start with the determinant of the coefficients:

$$\Delta=\begin{vmatrix}1&2&3\2&5&7\3&7&\lambda\end{vmatrix}
=1(5\lambda-49)-2(2\lambda-21)+3(14-15)=\lambda-10.$$

**(a)** If $\lambda\neq10$ then $\Delta\neq0$ and Cramer's rule gives one solution for every $\mu$.

**(b) and (c)** need $\lambda=10$, and then the rows matter. Notice $R_3=R_1+R_2$ on the left-hand
side when $\lambda=10$: $(1+2,\,2+5,\,3+7)=(3,7,10)$. The right-hand sides must obey the same
relation, so consistency requires $\mu=1+3=4$.

- $\lambda=10,\ \mu\neq4$: the third equation contradicts the first two — **no solution**.
- $\lambda=10,\ \mu=4$: the third equation says nothing new — **infinitely many solutions**, a line.

**What to carry away.** $\Delta=0$ alone never decides between "no solution" and "infinitely many".
Find the dependence between the rows and apply it to the constants.

### 2. Determinants of things built from $A$

$A$ is a $3\times3$ matrix with $|A|=2$. Find $\left|\operatorname{adj}\left(2A^{-1}\right)\right|$.

**Solution.** Work from the inside out, one rule at a time.

1. $|A^{-1}|=\dfrac1{|A|}=\dfrac12$.
2. Scaling a $3\times3$ matrix multiplies its determinant by the cube of the scalar:
   $|2A^{-1}|=2^{3}\cdot\tfrac12=4$.
3. For an $n\times n$ matrix $M$, $|\operatorname{adj}M|=|M|^{\,n-1}$, so with $n=3$:
   $\left|\operatorname{adj}(2A^{-1})\right|=4^{2}=16$.

**Trap.** The exponent in step 2 is the order of the matrix, not the power in the question, and the
exponent in step 3 is $n-1$, not $n$. Both are off-by-one errors that cost a whole question.
