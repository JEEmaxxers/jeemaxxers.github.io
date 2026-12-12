### 1. A sum that collapses

Find $\displaystyle S_n=\sum_{r=1}^{n}\frac{1}{r(r+2)}$, and its limit as $n\to\infty$.

**Solution.** Split the term so that consecutive pieces cancel:

$$\frac{1}{r(r+2)}=\frac12\left(\frac1r-\frac1{r+2}\right).$$

Summing from $r=1$ to $n$, every $-\tfrac1{r+2}$ meets a $+\tfrac1{r}$ two steps later, so only the
first two positive terms and the last two negative terms survive:

$$S_n=\frac12\left(1+\frac12-\frac1{n+1}-\frac1{n+2}\right)=\frac34-\frac{2n+3}{2(n+1)(n+2)}.$$

Check $n=1$: the formula gives $\tfrac34-\tfrac5{12}=\tfrac13$, and the sum is $\tfrac1{1\cdot3}=\tfrac13$. As $n\to\infty$ the second piece vanishes and $S_\infty=\tfrac34$.

**What to carry away.** The gap in the denominator tells you how many terms are left stranded at
each end: a gap of $2$ leaves two at the front and two at the back.

### 2. An arithmetico-geometric series

Evaluate $\displaystyle T=\sum_{r=1}^{\infty}\frac{2r+1}{3^{r}}$.

**Solution.** Split it into a pure AGP and a pure GP:

$$T=2\sum_{r=1}^{\infty}\frac{r}{3^{r}}+\sum_{r=1}^{\infty}\frac{1}{3^{r}}.$$

For $|x|<1$, $\displaystyle\sum_{r=1}^{\infty}rx^{r}=\frac{x}{(1-x)^{2}}$. With $x=\tfrac13$ that is
$\dfrac{1/3}{(2/3)^{2}}=\dfrac34$. The geometric part is $\dfrac{1/3}{1-1/3}=\dfrac12$. So

$$T=2\left(\frac34\right)+\frac12=2.$$

**If you have forgotten the formula**, derive it in two lines: write $S=\sum rx^r$, multiply by $x$,
subtract, and the right-hand side becomes a plain geometric series. That derivation is quicker than
searching your memory, and it never misremembers.
