### 1. A square root that will not integrate

Evaluate $\displaystyle I=\int_{1}^{4}\frac{\sqrt{x}}{\sqrt{x}+\sqrt{5-x}}\,dx$.

**Solution.** Nothing here has an antiderivative worth hunting for, which is the signal to use the
reflection property $\int_a^b f(x)\,dx=\int_a^b f(a+b-x)\,dx$. Here $a+b=5$, so replacing $x$ by
$5-x$ swaps the two square roots:

$$I=\int_{1}^{4}\frac{\sqrt{5-x}}{\sqrt{5-x}+\sqrt{x}}\,dx.$$

Add the two expressions for $I$. The integrands now share a denominator and their numerators add to
it, so the sum is the constant $1$:

$$2I=\int_{1}^{4}1\,dx=3\quad\Longrightarrow\quad I=\frac32.$$

**What to carry away.** Whenever the integrand is $\dfrac{g(x)}{g(x)+g(a+b-x)}$ the answer is
always half the length of the interval, whatever $g$ is. Recognising the shape is the whole problem.

### 2. Killing half the integrand before you start

Evaluate $\displaystyle J=\int_{-\pi/2}^{\pi/2}\left(x^{3}|x|+\sin^{5}x+\cos^{2}x\right)dx$.

**Solution.** The interval is symmetric about $0$, so test each term for parity before integrating
anything.

- $x^{3}|x|$ is odd $\times$ even $=$ odd.
- $\sin^{5}x$ is odd.
- $\cos^{2}x$ is even.

Both odd terms integrate to zero over a symmetric interval, and the even term doubles:

$$J=2\int_{0}^{\pi/2}\cos^{2}x\,dx=2\int_{0}^{\pi/2}\frac{1+\cos 2x}{2}\,dx
=\left[x+\frac{\sin 2x}{2}\right]_{0}^{\pi/2}=\frac{\pi}{2}.$$

**Trap.** Parity is about the *integrand*, not the terms you wish were there. $x^3|x|$ looks even
because of the modulus; it is not. Check each factor separately and multiply the signs.
