### 1. Two lines that never meet

Find the shortest distance between
$L_1:\ \vec r=(1,2,3)+t(2,-1,1)$ and $L_2:\ \vec r=(2,4,5)+s(1,1,-2)$.

**Solution.** The direction vectors are not proportional, so the lines are either intersecting or
skew; the shortest-distance formula handles both, returning $0$ in the first case.

$$\vec d_1\times\vec d_2=\begin{vmatrix}\hat i&\hat j&\hat k\2&-1&1\1&1&-2\end{vmatrix}
=\hat i(2-1)-\hat j(-4-1)+\hat k(2+1)=(1,5,3),\qquad |\vec d_1\times\vec d_2|=\sqrt{35}.$$

The vector joining the two given points is $\vec\Delta=(2,4,5)-(1,2,3)=(1,2,2)$, so

$$d=\frac{\left|\vec\Delta\cdot(\vec d_1\times\vec d_2)\right|}{|\vec d_1\times\vec d_2|}
=\frac{|1+10+6|}{\sqrt{35}}=\frac{17}{\sqrt{35}}\approx 2.87.$$

Since $d\neq 0$ the lines are skew.

**What to carry away.** The numerator is the scalar triple product. If it comes out zero the lines
are coplanar — then they intersect (different directions) or are parallel (same direction).

### 2. Reflecting a point in a plane

Find the image of $P(2,-1,3)$ in the plane $2x-y+2z=7$.

**Solution.** The normal is $\vec n=(2,-1,2)$ with $|\vec n|=3$. Put $P$ into the plane's left-hand
side: $2(2)-(-1)+2(3)=11$, while the plane needs $7$. The excess is $11-7=4$.

Walk from $P$ along $-\hat n$. Moving by $\lambda\vec n$ changes that left-hand side by
$\lambda|\vec n|^2=9\lambda$, so the foot of the perpendicular needs $9\lambda=-4$, i.e.
$\lambda=-\tfrac49$:

$$F=P-\tfrac49(2,-1,2)=\left(\tfrac{10}{9},-\tfrac59,\tfrac{19}{9}\right).$$

The image is twice as far, $\lambda=-\tfrac89$:

$$P'=P-\tfrac89(2,-1,2)=\left(\tfrac29,-\tfrac19,\tfrac{11}{9}\right).$$

**Check it.** Substituting $P'$ gives $\tfrac{4+1+22}{9}=3$. The plane's value at $P$ was $11$ and
at $P'$ is $3$ — equally far from $7$ on either side, which is exactly what a mirror image means.
