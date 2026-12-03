/* Unit 9 · Inverse Trigonometric Functions */
M12.addConcepts(9, String.raw`
#C u9-inverse-trig Inverse trigonometric functions and their principal ranges
pre: f-inverse-fn, f-trig-ratios, f-quadrants
R: Each trig function is made one-to-one by restricting its domain; its inverse returns the unique angle in that **principal range**: $\sin^{-1}$ and $\csc^{-1}$ in $\left[-\frac\pi2,\frac\pi2\right]$, $\cos^{-1}$ and $\sec^{-1}$ in $[0,\pi]$, $\tan^{-1}$ in $\left(-\frac\pi2,\frac\pi2\right)$, $\cot^{-1}$ in $(0,\pi)$.
F: | function | domain | principal range |
| --- | --- | --- |
| $\sin^{-1}x$ | $[-1,1]$ | $\left[-\frac\pi2,\frac\pi2\right]$ |
| $\cos^{-1}x$ | $[-1,1]$ | $[0,\pi]$ |
| $\tan^{-1}x$ | $\R$ | $\left(-\frac\pi2,\frac\pi2\right)$ |
| $\csc^{-1}x$ | $(-\infty,-1]\cup[1,\infty)$ | $\left[-\frac\pi2,0\right)\cup\left(0,\frac\pi2\right]$ |
| $\sec^{-1}x$ | $(-\infty,-1]\cup[1,\infty)$ | $\left[0,\frac\pi2\right)\cup\left(\frac\pi2,\pi\right]$ |
| $\cot^{-1}x$ | $\R$ | $(0,\pi)$ |
B: $y=\sin^{-1}x$ means "$y$ is the angle in $\left[-\frac\pi2,\frac\pi2\right]$ whose sine is $x$". The function $\sin x$ repeats its values, so without a restriction there would be infinitely many such angles; the restriction picks exactly one.
The domain of each inverse is the range of the original function: $\sin x$ only takes values in $[-1,1]$, so $\sin^{-1}x$ only accepts inputs in $[-1,1]$.
X: **Memory aid for the ranges.** Functions whose negative inputs should give negative angles ($\sin^{-1},\tan^{-1},\csc^{-1}$) use the interval around $0$. Those that give obtuse angles for negative inputs ($\cos^{-1},\sec^{-1},\cot^{-1}$) use an interval from $0$ to $\pi$.
$\sin^{-1}x$ is **not** $\frac1{\sin x}$; that reciprocal is $\csc x$.
E: $\sin^{-1}\left(-\frac12\right)=-\frac\pi6$ (not $\frac{7\pi}6$ or $\frac{11\pi}6$, which are outside the principal range).
M: Giving an angle outside the principal range, e.g. $\cos^{-1}\left(-\frac12\right)=-\frac\pi3$ (wrong) instead of $\frac{2\pi}3$.

#C u9-principal-value Finding principal values
pre: u9-inverse-trig
R: To find $\sin^{-1}a$ (or another inverse), find the reference angle for $|a|$, then place it in the principal range with the correct sign.
B: **Steps:**
1. Ignore the sign and find the standard angle: e.g. $\cos\alpha=\frac{\sqrt2}2\Rightarrow\alpha=\frac\pi4$.
2. Use the principal range: for a negative input,
- $\sin^{-1}(-a)=-\sin^{-1}a$, $\tan^{-1}(-a)=-\tan^{-1}a$, $\csc^{-1}(-a)=-\csc^{-1}a$;
- $\cos^{-1}(-a)=\pi-\cos^{-1}a$, $\sec^{-1}(-a)=\pi-\sec^{-1}a$, $\cot^{-1}(-a)=\pi-\cot^{-1}a$.
E: $\cos^{-1}\left(-\frac12\right)=\pi-\frac\pi3=\frac{2\pi}3$; $\ \sin^{-1}\left(-\frac{\sqrt3}2\right)=-\frac\pi3$.
M: Using $-\frac{\pi}{3}$ for $\cos^{-1}\left(-\frac12\right)$.

#C u9-composite Expressions like $\sin^{-1}(\cos\theta)$
pre: u9-principal-value, f-quadrants
R: Work from the inside out: evaluate the inner trig value first, then find the principal value of the outer inverse.
B: $\sin^{-1}\left[\cos\frac{\pi}3\right]=\sin^{-1}\left(\frac12\right)=\frac\pi6$.
Note that $\sin^{-1}(\sin\theta)=\theta$ only when $\theta$ is already in $\left[-\frac\pi2,\frac\pi2\right]$.
E: $\cos^{-1}\left[\sin\left(-\frac\pi6\right)\right]=\cos^{-1}\left(-\frac12\right)=\frac{2\pi}3$.

#C u9-domain Domains of functions with inverse trig
pre: u9-inverse-trig, f-inequalities
R: Put the inside expression into the allowed domain: $-1\le u\le1$ for $\sin^{-1}u$, $\cos^{-1}u$; $|u|\ge1$ for $\sec^{-1}u$, $\csc^{-1}u$; any real $u$ for $\tan^{-1}u$, $\cot^{-1}u$. Then solve the inequality for $x$ and combine with any other restrictions.
B: **Examples of the inequalities:**
- $\sin^{-1}(5x-3)$: $-1\le5x-3\le1$;
- $\sec^{-1}(x+2)$: $x+2\ge1$ or $x+2\le-1$;
- also respect roots ($\sqrt u$ needs $u\ge0$) and logs ($\ln u$ needs $u>0$).
When there are several conditions, the domain is their **intersection**.
E: $\sin^{-1}\left(\frac{x^2-5}4\right)$: $-4\le x^2-5\le4\Rightarrow1\le x^2\le9\Rightarrow x\in[-3,-1]\cup[1,3]$.
M: Solving only $u\le1$ and forgetting $u\ge-1$.

#C u9-relations Reciprocal and complementary relations
pre: u9-inverse-trig
R: $\csc^{-1}x=\sin^{-1}\frac1x$, $\sec^{-1}x=\cos^{-1}\frac1x$, $\cot^{-1}x=\tan^{-1}\frac1x$ ($x>0$); and $\sin^{-1}x+\cos^{-1}x=\frac\pi2$, $\tan^{-1}x+\cot^{-1}x=\frac\pi2$, $\sec^{-1}x+\csc^{-1}x=\frac\pi2$.
F: $$\csc^{-1}x=\sin^{-1}\frac1x,\quad \sec^{-1}x=\cos^{-1}\frac1x,\quad \sin^{-1}x+\cos^{-1}x=\frac\pi2,\quad \tan^{-1}x+\cot^{-1}x=\frac\pi2$$
B: **Proof of a reciprocal relation:** let $\csc^{-1}x=y$; then $\csc y=x$, so $\sin y=\frac1x$, and $y$ is in the right range, so $y=\sin^{-1}\frac1x$.
**Proof of a complementary relation:** let $\sin^{-1}x=y$; then $x=\sin y=\cos\left(\frac\pi2-y\right)$ with $\frac\pi2-y\in[0,\pi]$, so $\cos^{-1}x=\frac\pi2-y$.
E: $\cot^{-1}(x+1)=\tan^{-1}\frac{1}{x+1}$ for $x+1>0$.

#C u9-triangle Converting with a right triangle
pre: f-pythagoras, u9-inverse-trig
R: For a positive argument, an inverse trig value is an acute angle in a right triangle; draw it, find the third side, and read off any other ratio.
B: $\cos^{-1}\frac5{13}=\alpha$: adjacent $5$, hypotenuse $13$, so opposite $=\sqrt{169-25}=12$. Hence $\alpha=\sin^{-1}\frac{12}{13}=\tan^{-1}\frac{12}5=\sec^{-1}\frac{13}{5}$.
This works because for positive arguments every principal value is an acute angle.
E: $\tan^{-1}\frac43=\alpha$: opposite 4, adjacent 3, hypotenuse 5, so $\sin\alpha=\frac45$, $\cos\alpha=\frac35$.
M: Applying the triangle method to a negative argument without fixing the sign.

#C u9-half-angle-eval Trig functions of half an inverse angle
pre: u9-triangle, f-compound
R: To find $\cos\left(\frac12\cot^{-1}\frac5{12}\right)$ and similar, let $\alpha$ be the inverse angle, get $\cos\alpha$ (or $\sin\alpha$) from a triangle, then use a half-angle formula.
F: $$\cos\frac\alpha2=\sqrt{\frac{1+\cos\alpha}{2}},\qquad \sin\frac\alpha2=\sqrt{\frac{1-\cos\alpha}2},\qquad \tan\frac\alpha2=\frac{\sin\alpha}{1+\cos\alpha}$$
B: For a positive argument $\alpha$ is acute, so $\frac\alpha2$ is acute too and all its ratios are positive: take the positive square roots.
E: $\sin\left(\frac12\tan^{-1}\frac43\right)$: $\cos\alpha=\frac35$, so $\sin\frac\alpha2=\sqrt{\frac{1-3/5}2}=\frac1{\sqrt5}$.

#C u9-sum-formulas Sum and difference formulas
pre: u9-inverse-trig, f-compound
R: $\tan^{-1}x\pm\tan^{-1}y=\tan^{-1}\dfrac{x\pm y}{1\mp xy}$; $\sin^{-1}x\pm\sin^{-1}y=\sin^{-1}\left(x\sqrt{1-y^2}\pm y\sqrt{1-x^2}\right)$; $\cos^{-1}x\pm\cos^{-1}y=\cos^{-1}\left(xy\mp\sqrt{(1-x^2)(1-y^2)}\right)$.
F: $$\tan^{-1}x+\tan^{-1}y=\tan^{-1}\frac{x+y}{1-xy},\qquad \tan^{-1}x-\tan^{-1}y=\tan^{-1}\frac{x-y}{1+xy}$$ $$\sin^{-1}x\pm\sin^{-1}y=\sin^{-1}\Big(x\sqrt{1-y^2}\pm y\sqrt{1-x^2}\Big),\qquad \cos^{-1}x\pm\cos^{-1}y=\cos^{-1}\Big(xy\mp\sqrt{(1-x^2)(1-y^2)}\Big)$$
B: **Proof idea:** put $\alpha=\tan^{-1}x$, $\beta=\tan^{-1}y$ and use $\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}$.
**Strategy for "prove that" questions:**
1. Convert every term to the same inverse function (often $\tan^{-1}$ or $\sin^{-1}$) using triangles.
2. Combine two terms at a time with the formulas.
3. Simplify the fraction; compare with the right side.
These formulas are valid when the angles stay in the principal ranges (in exam questions the numbers are chosen so that they do). If $xy>1$ in the $\tan^{-1}$ sum, the true answer is $\pi$ plus the formula's value.
X: **Checking the range:** for example $\tan^{-1}x+\tan^{-1}y$ with $x,y>0$ and $xy>1$ is more than $\frac\pi2$; the formula's $\tan^{-1}$ would give a negative angle, so add $\pi$. A quick decimal check with a calculator always catches this.
E: $\tan^{-1}\frac12+\tan^{-1}\frac13=\tan^{-1}\frac{\frac12+\frac13}{1-\frac16}=\tan^{-1}1=\frac\pi4$.
M: Using $1+xy$ in the denominator of the **sum** formula (the sum has $1-xy$).

#C u9-double Double-angle forms
pre: u9-sum-formulas
R: $2\tan^{-1}x=\tan^{-1}\frac{2x}{1-x^2}$ ($|x|<1$), $2\sin^{-1}x=\sin^{-1}\left(2x\sqrt{1-x^2}\right)$, $2\cos^{-1}x=\cos^{-1}(2x^2-1)$, and $2\tan^{-1}x=\cos^{-1}\frac{1-x^2}{1+x^2}$ ($x\ge0$).
B: Set $y=x$ in the sum formulas, or use $\tan2\alpha$, $\sin2\alpha$, $\cos2\alpha$ with $\alpha$ the inverse angle.
For $\cos2\alpha$ in terms of $\tan\alpha$: $\cos2\alpha=\frac{1-\tan^2\alpha}{1+\tan^2\alpha}$.
E: $2\tan^{-1}\frac15=\tan^{-1}\dfrac{2/5}{1-1/25}=\tan^{-1}\dfrac{5}{12}$.
`);

M12.addQuestions(9, String.raw`
#Q 9.1 1(i)
Q: Find the principal value of $\sin^{-1}\left(\frac{\sqrt3}{2}\right)$.
T: u9-principal-value
S: The angle in $\left[-\frac\pi2,\frac\pi2\right]$ whose sine is $\frac{\sqrt3}2$ is $\frac\pi3$.
C: u9-principal-value
X: The principal value of $\sin^{-1}$ lies in $\left[-\frac\pi2,\frac\pi2\right]$.
X: $\sin\frac\pi3=\frac{\sqrt3}2$ (from the 30°–60°–90° triangle: sides $1,\sqrt3,2$).
X: $\frac\pi3$ is inside the range, so it is the answer.
A: $\frac{\pi}{3}$.

#Q 9.1 1(ii)
Q: Find the principal value of $\cos^{-1}\left(-\frac{\sqrt2}{2}\right)$.
T: u9-principal-value
S: Reference angle: $\cos\frac\pi4=\frac{\sqrt2}2$. The range of $\cos^{-1}$ is $[0,\pi]$, and cosine is negative in Q II.
C: u9-principal-value
X: Ignore the sign first: $\cos^{-1}\frac{\sqrt2}2=\frac\pi4$.
X: $\cos^{-1}$ gives angles in $[0,\pi]$; a negative cosine means the angle is in $\left(\frac\pi2,\pi\right]$.
S: $\cos^{-1}\left(-\frac{\sqrt2}2\right)=\pi-\frac\pi4=\frac{3\pi}4$.
X: $\cos^{-1}(-x)=\pi-\cos^{-1}x$.
X: Check: $\cos\frac{3\pi}4=-\cos\frac\pi4=-\frac{\sqrt2}2$ ✓.
A: $\frac{3\pi}{4}$.

#Q 9.1 1(iii)
Q: Find the principal value of $\tan^{-1}(-\sqrt3)$.
T: u9-principal-value
S: $\tan\frac\pi3=\sqrt3$; for a negative input, $\tan^{-1}(-a)=-\tan^{-1}a$.
C: u9-principal-value
X: $\tan^{-1}$ gives angles in $\left(-\frac\pi2,\frac\pi2\right)$.
X: $\tan^{-1}\sqrt3=\frac\pi3$, so $\tan^{-1}(-\sqrt3)=-\frac\pi3$.
X: Check: $\tan\left(-\frac\pi3\right)=-\tan\frac\pi3=-\sqrt3$ ✓.
A: $-\frac{\pi}{3}$.

#Q 9.1 1(iv)
Q: Find the principal value of $\sec^{-1}\left(\frac{2}{\sqrt3}\right)$.
T: u9-principal-value, u9-relations
S: $\sec^{-1}\frac2{\sqrt3}=\cos^{-1}\frac{\sqrt3}2=\frac\pi6$.
C: u9-relations
X: $\sec^{-1}x=\cos^{-1}\frac1x$.
X: $\frac1{2/\sqrt3}=\frac{\sqrt3}2$.
X: $\cos\frac\pi6=\frac{\sqrt3}2$, and $\frac\pi6\in[0,\pi]$.
A: $\frac{\pi}{6}$.

#Q 9.1 1(v)
Q: Find the principal value of $\csc^{-1}(-\sqrt2)$.
T: u9-principal-value, u9-relations
S: $\csc^{-1}(-\sqrt2)=\sin^{-1}\left(-\frac1{\sqrt2}\right)=-\frac\pi4$.
C: u9-relations, u9-principal-value
X: $\csc^{-1}x=\sin^{-1}\frac1x$, so $\csc^{-1}(-\sqrt2)=\sin^{-1}\left(-\frac1{\sqrt2}\right)$.
X: $\sin^{-1}\frac1{\sqrt2}=\frac\pi4$, and $\sin^{-1}(-x)=-\sin^{-1}x$.
A: $-\frac{\pi}{4}$.

#Q 9.1 1(vi)
Q: Find the principal value of $\sin^{-1}\left[\cos\left(\frac{3\pi}{4}\right)\right]$.
T: u9-composite
S: Inside first: $\cos\frac{3\pi}4=-\frac{1}{\sqrt2}$.
C: f-quadrants
X: $\frac{3\pi}4=\pi-\frac\pi4$ is in Q II, where cosine is negative.
X: $\cos\frac{3\pi}4=-\cos\frac\pi4=-\frac1{\sqrt2}$.
S: $\sin^{-1}\left(-\frac1{\sqrt2}\right)=-\frac\pi4$.
C: u9-composite
X: $\sin^{-1}(-x)=-\sin^{-1}x$ and $\sin^{-1}\frac1{\sqrt2}=\frac\pi4$.
X: Note the answer is not $\frac{3\pi}4$: $\sin^{-1}$ only returns angles in $\left[-\frac\pi2,\frac\pi2\right]$.
A: $-\frac{\pi}{4}$.

#Q 9.1 1(vii)
Q: Find the principal value of $\tan^{-1}\left[\cot\left(\frac{\pi}{6}\right)\right]$.
T: u9-composite
S: $\cot\frac\pi6=\sqrt3$.
X: $\cot\frac\pi6=\dfrac{\cos\frac\pi6}{\sin\frac\pi6}=\dfrac{\sqrt3/2}{1/2}=\sqrt3$.
S: $\tan^{-1}\sqrt3=\frac\pi3$.
C: u9-composite
X: $\tan\frac\pi3=\sqrt3$ and $\frac\pi3\in\left(-\frac\pi2,\frac\pi2\right)$.
X: In general $\tan^{-1}(\cot\theta)=\frac\pi2-\theta$ for $0<\theta<\pi$: $\frac\pi2-\frac\pi6=\frac\pi3$ ✓.
A: $\frac{\pi}{3}$.

#Q 9.1 1(viii)
Q: Find the principal value of $\sec^{-1}\left[2\cos\left(\frac{3\pi}{4}\right)\right]$.
T: u9-composite, u9-relations
S: $2\cos\frac{3\pi}4=2\left(-\frac{\sqrt2}2\right)=-\sqrt2$.
X: $\cos\frac{3\pi}4=-\frac{\sqrt2}2$ (Q II).
X: $2\cdot\frac{\sqrt2}2=\sqrt2$, so the inside is $-\sqrt2$.
S: $\sec^{-1}(-\sqrt2)=\cos^{-1}\left(-\frac{1}{\sqrt2}\right)=\pi-\frac\pi4=\frac{3\pi}4$.
C: u9-relations, u9-principal-value
X: $\sec^{-1}x=\cos^{-1}\frac1x$: $\frac1{-\sqrt2}=-\frac1{\sqrt2}$.
X: $\cos^{-1}(-x)=\pi-\cos^{-1}x=\pi-\frac\pi4$.
A: $\frac{3\pi}{4}$.

#Q 9.1 1(ix)
Q: Find the principal value of $\csc^{-1}\left(\sqrt2\cos\frac\pi4\right)$.
T: u9-composite
S: $\sqrt2\cos\frac\pi4=\sqrt2\cdot\frac{1}{\sqrt2}=1$.
X: $\cos\frac\pi4=\frac1{\sqrt2}$; $\sqrt2\cdot\frac1{\sqrt2}=1$.
S: $\csc^{-1}1=\sin^{-1}1=\frac\pi2$.
C: u9-relations
X: $\csc^{-1}1=\sin^{-1}\frac11=\sin^{-1}1$.
X: $\sin\frac\pi2=1$ and $\frac\pi2$ is the top of the range $\left[-\frac\pi2,\frac\pi2\right]$.
A: $\frac{\pi}{2}$.

#Q 9.1 1(x)
Q: Find the principal value of $\tan^{-1}\left[3\cos\left\{3\cos^{-1}\left(\frac{\sqrt3}{2}\right)\right\}\right]$.
T: u9-composite
S: Innermost: $\cos^{-1}\frac{\sqrt3}2=\frac\pi6$, so $3\cdot\frac\pi6=\frac\pi2$.
C: u9-principal-value
X: Work from the inside out.
X: $\cos\frac\pi6=\frac{\sqrt3}2$, so $\cos^{-1}\frac{\sqrt3}2=\frac\pi6$.
X: $3\cdot\frac\pi6=\frac{3\pi}6=\frac\pi2$.
S: $\cos\frac\pi2=0$, so the expression is $\tan^{-1}(3\cdot0)=\tan^{-1}0=0$.
C: u9-composite
X: $\cos\frac\pi2=0$, so $3\cos\frac\pi2=0$.
X: $\tan0=0$, so $\tan^{-1}0=0$.
A: $0$.

#Q 9.1 1(xi)
Q: Find the principal value of $\csc^{-1}\left[\frac43\cos\left\{\tan^{-1}\left(\frac{1}{\sqrt3}\right)\right\}\right]$.
T: u9-composite
S: $\tan^{-1}\frac1{\sqrt3}=\frac\pi6$ and $\cos\frac\pi6=\frac{\sqrt3}2$.
X: $\tan\frac\pi6=\frac{1/2}{\sqrt3/2}=\frac1{\sqrt3}$, so $\tan^{-1}\frac1{\sqrt3}=\frac\pi6$.
X: $\cos\frac\pi6=\frac{\sqrt3}2$.
S: $\frac43\cdot\frac{\sqrt3}2=\frac{2\sqrt3}3=\frac2{\sqrt3}$, and $\csc^{-1}\frac2{\sqrt3}=\sin^{-1}\frac{\sqrt3}2=\frac\pi3$.
C: u9-relations
X: $\frac43\cdot\frac{\sqrt3}2=\frac{4\sqrt3}6=\frac{2\sqrt3}3$; and $\frac{2\sqrt3}3=\frac{2\sqrt3}{\sqrt3\cdot\sqrt3}=\frac2{\sqrt3}$.
X: $\csc^{-1}\frac2{\sqrt3}=\sin^{-1}\frac{\sqrt3}2=\frac\pi3$.
A: $\frac{\pi}{3}$.

#Q 9.1 2(i)
Q: Find the domain of $f(x)=\sin^{-1}(5x-3)$.
T: u9-domain
S: Need $-1\le5x-3\le1\Rightarrow2\le5x\le4$.
C: u9-domain
X: $\sin^{-1}u$ is defined only for $-1\le u\le1$.
X: Add 3 to every part: $2\le5x\le4$.
X: Divide every part by 5: $\frac25\le x\le\frac45$.
A: $\left[\frac25,\frac45\right]$.

#Q 9.1 2(ii)
Q: Find the domain of $g(x)=\cos^{-1}\sqrt{x-3}$.
T: u9-domain
S: The root needs $x-3\ge0$; $\cos^{-1}$ needs $\sqrt{x-3}\le1$ (it is automatically $\ge-1$).
C: u9-domain
X: $\sqrt{x-3}$ exists only when $x-3\ge0$.
X: $\cos^{-1}u$ needs $-1\le u\le1$; a square root is never negative, so only $\sqrt{x-3}\le1$ matters.
S: $0\le x-3\le1\Rightarrow3\le x\le4$.
X: Square $\sqrt{x-3}\le1$ (both sides are $\ge0$): $x-3\le1$.
X: Add 3: $3\le x\le4$.
A: $[3,4]$.

#Q 9.1 2(iii)
Q: Find the domain of $h(x)=\csc^{-1}(x^2-3)$.
T: u9-domain
S: Need $|x^2-3|\ge1$: either $x^2-3\ge1$ or $x^2-3\le-1$.
C: u9-domain
X: $\csc^{-1}u$ is defined for $|u|\ge1$, i.e. $u\le-1$ or $u\ge1$.
S: $x^2\ge4\Rightarrow x\le-2$ or $x\ge2$; $\ x^2\le2\Rightarrow-\sqrt2\le x\le\sqrt2$.
C: f-inequalities
X: $x^2-3\ge1\Rightarrow x^2\ge4\Rightarrow|x|\ge2$.
X: $x^2-3\le-1\Rightarrow x^2\le2\Rightarrow|x|\le\sqrt2$.
X: Join the two sets with $\cup$.
A: $(-\infty,-2]\cup[-\sqrt2,\sqrt2]\cup[2,\infty)$.

#Q 9.1 2(iv)
Q: Find the domain of $k(x)=\sin^{-1}(\ln x)$.
T: u9-domain, f-logs
S: $-1\le\ln x\le1\Rightarrow e^{-1}\le x\le e$ (and $x>0$ automatically).
C: u9-domain
X: $\ln x$ needs $x>0$; $\sin^{-1}$ needs $-1\le\ln x\le1$.
X: $e^x$ is increasing, so apply it to every part: $e^{-1}\le x\le e^1$.
X: Every such $x$ is already positive.
A: $\left[\frac1e,e\right]$.

#Q 9.1 2(v)
Q: Find the domain of $p(x)=\tan^{-1}\sqrt{4-x^2}$.
T: u9-domain
S: $\tan^{-1}$ accepts every real input; only the root restricts: $4-x^2\ge0$.
C: u9-domain
X: The domain of $\tan^{-1}$ is all of $\mathbb R$.
X: $4-x^2\ge0\Rightarrow x^2\le4\Rightarrow-2\le x\le2$.
A: $[-2,2]$.

#Q 9.1 2(vi)
Q: Find the domain of $q(x)=\sec^{-1}(x+2)$.
T: u9-domain
S: Need $x+2\ge1$ or $x+2\le-1$, i.e. $x\ge-1$ or $x\le-3$.
C: u9-domain
X: $\sec^{-1}u$ is defined for $u\le-1$ or $u\ge1$.
X: $x+2\ge1\Rightarrow x\ge-1$; $x+2\le-1\Rightarrow x\le-3$.
A: $(-\infty,-3]\cup[-1,\infty)$.

#Q 9.1 2(vii)
Q: Find the domain of $u(x)=\sec^{-1}\left(\frac{3x-1}{2}\right)$.
T: u9-domain
S: $\frac{3x-1}2\ge1\Rightarrow x\ge1$; $\ \frac{3x-1}2\le-1\Rightarrow x\le-\frac13$.
C: u9-domain
X: Multiply by 2: $3x-1\ge2\Rightarrow3x\ge3\Rightarrow x\ge1$.
X: $3x-1\le-2\Rightarrow3x\le-1\Rightarrow x\le-\frac13$.
A: $\left(-\infty,-\frac13\right]\cup[1,\infty)$.

#Q 9.1 2(viii)
Q: Find the domain of $v(x)=\sin^{-1}(\ln x)+\csc^{-1}(e^x)$.
T: u9-domain
S: $\sin^{-1}(\ln x)$: $\frac1e\le x\le e$.
C: u9-domain
X: The sum is defined only where both parts are defined, so find each domain and intersect.
X: $-1\le\ln x\le1\Rightarrow e^{-1}\le x\le e$.
S: $\csc^{-1}(e^x)$: $e^x\ge1$ (it is always positive), so $x\ge0$.
X: $\csc^{-1}u$ needs $|u|\ge1$; $e^x>0$, so $e^x\ge1$.
X: $e^x\ge1=e^0\Rightarrow x\ge0$.
S: Intersection: $\left[\frac1e,e\right]\cap[0,\infty)=\left[\frac1e,e\right]$.
X: $\frac1e\approx0.37>0$, so all of $\left[\frac1e,e\right]$ is inside $[0,\infty)$.
A: $\left[\frac1e,e\right]$.

#Q 9.1 3(i)
Q: Show that $\cos^{-1}\frac{8}{17}=\sin^{-1}\frac{15}{17}$.
T: u9-triangle
S: Let $\alpha=\cos^{-1}\frac8{17}$, an acute angle with $\cos\alpha=\frac8{17}$.
C: u9-triangle
X: $\cos^{-1}\frac8{17}$ is in $[0,\pi]$, and $\frac8{17}>0$, so the angle is acute.
S: $\sin\alpha=\sqrt{1-\frac{64}{289}}=\frac{15}{17}$ (positive, since $\alpha$ is acute).
C: f-trig-identities
X: $1-\frac{64}{289}=\frac{289-64}{289}=\frac{225}{289}$.
X: $\sqrt{\frac{225}{289}}=\frac{15}{17}$ (an 8–15–17 triangle).
S: So $\alpha=\sin^{-1}\frac{15}{17}$. $\blacksquare$
X: $\alpha$ is acute with $\sin\alpha=\frac{15}{17}$, so it is the principal value $\sin^{-1}\frac{15}{17}$.
A: Shown.

#Q 9.1 3(ii)
Q: Show that $\csc^{-1}\frac54=\cos^{-1}\frac35$.
T: u9-triangle, u9-relations
S: $\csc^{-1}\frac54=\alpha$ means $\sin\alpha=\frac45$ with $\alpha$ acute.
C: u9-relations
X: $\csc\alpha=\frac54\Rightarrow\sin\alpha=\frac45$; $\frac54>0$ so $\alpha\in\left(0,\frac\pi2\right]$.
S: Then $\cos\alpha=\frac35$ (3–4–5 triangle), so $\alpha=\cos^{-1}\frac35$. $\blacksquare$
C: u9-triangle
X: $\cos\alpha=\sqrt{1-\frac{16}{25}}=\sqrt{\frac9{25}}=\frac35$.
X: $\alpha$ is acute, so it is also the principal value of $\cos^{-1}\frac35$.
A: Shown.

#Q 9.1 3(iii)
Q: Show that $2\tan^{-1}\frac34=\tan^{-1}\frac{24}7$.
T: u9-double
S: $\tan\left(2\alpha\right)=\dfrac{2\tan\alpha}{1-\tan^2\alpha}$ with $\tan\alpha=\frac34$: $\ \dfrac{3/2}{1-9/16}=\dfrac{3/2}{7/16}=\dfrac{24}7$.
C: u9-double
X: Let $\alpha=\tan^{-1}\frac34$. Numerator: $2\cdot\frac34=\frac32$.
X: Denominator: $1-\frac9{16}=\frac7{16}$.
X: $\frac32\div\frac7{16}=\frac32\cdot\frac{16}7=\frac{48}{14}=\frac{24}7$.
S: Since $\frac34<1$, $\alpha<\frac\pi4$ and $2\alpha<\frac\pi2$ is in the principal range. So $2\alpha=\tan^{-1}\frac{24}7$. $\blacksquare$
X: $\tan\alpha<1=\tan\frac\pi4$ and $\tan$ is increasing, so $\alpha<\frac\pi4$.
X: Then $2\alpha<\frac\pi2$, so $2\alpha$ is the principal value of $\tan^{-1}\frac{24}7$.
A: Shown.

#Q 9.1 3(iv)
Q: Show that $2\sin^{-1}\frac7{25}=\sin^{-1}\frac{336}{625}$.
T: u9-double, u9-triangle
S: Let $\alpha=\sin^{-1}\frac7{25}$: $\cos\alpha=\frac{24}{25}$.
C: u9-triangle
X: $\cos\alpha=\sqrt{1-\frac{49}{625}}=\sqrt{\frac{576}{625}}=\frac{24}{25}$ (a 7–24–25 triangle).
S: $\sin2\alpha=2\cdot\frac7{25}\cdot\frac{24}{25}=\frac{336}{625}$, and $2\alpha<\frac\pi2$. So $2\alpha=\sin^{-1}\frac{336}{625}$. $\blacksquare$
C: u9-double
X: $\sin2\alpha=2\sin\alpha\cos\alpha$; $2\cdot7\cdot24=336$ and $25\cdot25=625$.
X: $\sin\alpha=\frac7{25}<\frac12$, so $\alpha<\frac\pi6$ and $2\alpha<\frac\pi3<\frac\pi2$: inside the range of $\sin^{-1}$.
A: Shown.

#Q 9.1 4(i)
Q: Without using a calculator, find $\cos\left(\frac12\cot^{-1}\frac5{12}\right)$.
T: u9-half-angle-eval
S: Let $\alpha=\cot^{-1}\frac5{12}$: adjacent 5, opposite 12, hypotenuse 13, so $\cos\alpha=\frac5{13}$.
C: u9-triangle
X: $\cot\alpha=\frac{\text{adjacent}}{\text{opposite}}=\frac5{12}$.
X: Hypotenuse $\sqrt{25+144}=\sqrt{169}=13$.
S: $\cos\frac\alpha2=\sqrt{\frac{1+\frac5{13}}2}=\sqrt{\frac{9}{13}}=\frac3{\sqrt{13}}$.
C: u9-half-angle-eval
X: Half-angle: $\cos\frac\alpha2=\sqrt{\dfrac{1+\cos\alpha}2}$; positive, since $\frac\alpha2<\frac\pi4$.
X: $1+\frac5{13}=\frac{18}{13}$; $\frac{18}{13}\div2=\frac9{13}$.
X: $\sqrt{\frac9{13}}=\frac3{\sqrt{13}}$.
A: $\frac{3}{\sqrt{13}}$.

#Q 9.1 4(ii)
Q: Without using a calculator, find $\sec\left(\frac12\sin^{-1}\frac7{25}\right)$.
T: u9-half-angle-eval
S: $\alpha=\sin^{-1}\frac7{25}$: $\cos\alpha=\frac{24}{25}$.
C: u9-triangle
X: $\sin\alpha=\frac7{25}$: 7–24–25 triangle, so $\cos\alpha=\frac{24}{25}$.
S: $\cos\frac\alpha2=\sqrt{\frac{1+\frac{24}{25}}2}=\sqrt{\frac{49}{50}}=\frac7{\sqrt{50}}$, so $\sec\frac\alpha2=\frac{\sqrt{50}}7=\frac{5\sqrt2}7$.
C: u9-half-angle-eval
X: $1+\frac{24}{25}=\frac{49}{25}$; half of it: $\frac{49}{50}$.
X: $\sqrt{\frac{49}{50}}=\frac7{\sqrt{50}}$; $\sec=\frac1{\cos}=\frac{\sqrt{50}}7$.
X: $\sqrt{50}=\sqrt{25\cdot2}=5\sqrt2$.
A: $\frac{\sqrt{50}}{7}=\frac{5\sqrt2}{7}$.

#Q 9.1 4(iii)
Q: Without using a calculator, find $\tan\left(\frac12\cot^{-1}\frac{24}7\right)$.
T: u9-half-angle-eval
S: $\alpha=\cot^{-1}\frac{24}7$: adjacent 24, opposite 7, hypotenuse 25, so $\sin\alpha=\frac7{25}$, $\cos\alpha=\frac{24}{25}$.
C: u9-triangle
X: Hypotenuse $\sqrt{24^2+7^2}=\sqrt{576+49}=\sqrt{625}=25$.
S: $\tan\frac\alpha2=\dfrac{\sin\alpha}{1+\cos\alpha}=\dfrac{7/25}{49/25}=\dfrac17$.
C: u9-half-angle-eval
X: $\tan\frac\alpha2=\dfrac{\sin\alpha}{1+\cos\alpha}$ avoids square roots.
X: $1+\frac{24}{25}=\frac{49}{25}$; $\frac7{25}\div\frac{49}{25}=\frac7{49}=\frac17$.
A: $\frac17$.

#Q 9.1 4(iv)
Q: Without using a calculator, find $\tan\left(\frac12\sin^{-1}\frac{\sqrt3}2\right)$.
T: u9-half-angle-eval, u9-principal-value
S: $\sin^{-1}\frac{\sqrt3}2=\frac\pi3$, so the expression is $\tan\frac\pi6$.
C: u9-principal-value
X: $\sin\frac\pi3=\frac{\sqrt3}2$, so $\sin^{-1}\frac{\sqrt3}2=\frac\pi3$.
X: $\frac12\cdot\frac\pi3=\frac\pi6$; $\tan\frac\pi6=\frac{1/2}{\sqrt3/2}=\frac1{\sqrt3}$.
A: $\frac{1}{\sqrt3}$.

#Q 9.1 4(v)
Q: Without using a calculator, find $\cot\left(\frac12\sec^{-1}\frac{2\sqrt6}3\right)$.
T: u9-half-angle-eval
S: $\alpha=\sec^{-1}\frac{2\sqrt6}3$: $\cos\alpha=\frac{3}{2\sqrt6}=\frac{\sqrt6}4$, $\sin\alpha=\sqrt{1-\frac6{16}}=\frac{\sqrt{10}}4$.
C: u9-triangle
X: $\cos\alpha=\frac1{\sec\alpha}=\frac3{2\sqrt6}=\frac{3\sqrt6}{12}=\frac{\sqrt6}4$.
X: $\cos^2\alpha=\frac6{16}$; $1-\frac6{16}=\frac{10}{16}$; $\sin\alpha=\frac{\sqrt{10}}4$.
S: $\cot\frac\alpha2=\dfrac{1+\cos\alpha}{\sin\alpha}=\dfrac{1+\frac{\sqrt6}4}{\frac{\sqrt{10}}4}=\dfrac{4+\sqrt6}{\sqrt{10}}$.
C: u9-half-angle-eval
X: $\cot\frac\alpha2=\dfrac{\cos\frac\alpha2}{\sin\frac\alpha2}=\dfrac{1+\cos\alpha}{\sin\alpha}$.
X: Multiply top and bottom by 4: $\dfrac{4+\sqrt6}{\sqrt{10}}$.
S: Squaring: $\dfrac{16+8\sqrt6+6}{10}=\dfrac{11+4\sqrt6}5$.
X: $(4+\sqrt6)^2=16+8\sqrt6+6=22+8\sqrt6$.
X: $\frac{22+8\sqrt6}{10}=\frac{11+4\sqrt6}5$; both forms are the same number.
A: $\frac{4+\sqrt6}{\sqrt{10}}=\sqrt{\frac{11+4\sqrt6}{5}}$.

#Q 9.1 4(vi)
Q: Without using a calculator, find $\csc\left(\frac12\cot^{-1}\frac43\right)$.
ref: printed as the second (v)
T: u9-half-angle-eval
S: $\alpha=\cot^{-1}\frac43$: $\cos\alpha=\frac45$.
C: u9-triangle
X: $\cot\alpha=\frac43$: adjacent 4, opposite 3, hypotenuse 5.
S: $\sin\frac\alpha2=\sqrt{\frac{1-\frac45}2}=\frac1{\sqrt{10}}$, so $\csc\frac\alpha2=\sqrt{10}$.
C: u9-half-angle-eval
X: $\sin\frac\alpha2=\sqrt{\dfrac{1-\cos\alpha}2}$.
X: $1-\frac45=\frac15$; half: $\frac1{10}$; $\sqrt{\frac1{10}}=\frac1{\sqrt{10}}$.
X: $\csc=\frac1{\sin}=\sqrt{10}$.
A: $\sqrt{10}$.

#Q 9.2 1
Q: Prove that $\sin^{-1}\frac7{25}+\sin^{-1}\frac{15}{17}=\cos^{-1}\frac{87}{425}$.
T: u9-sum-formulas, u9-triangle
S: Let $\alpha=\sin^{-1}\frac7{25}$ ($\cos\alpha=\frac{24}{25}$) and $\beta=\sin^{-1}\frac{15}{17}$ ($\cos\beta=\frac8{17}$).
C: u9-triangle
X: $\sin\alpha=\frac7{25}$: $\cos\alpha=\sqrt{1-\frac{49}{625}}=\frac{24}{25}$.
X: $\sin\beta=\frac{15}{17}$: $\cos\beta=\sqrt{1-\frac{225}{289}}=\frac8{17}$.
S: $\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta=\frac{24}{25}\cdot\frac8{17}-\frac7{25}\cdot\frac{15}{17}=\frac{192-105}{425}=\frac{87}{425}$.
C: f-compound
X: $24\cdot8=192$ and $7\cdot15=105$; denominators $25\cdot17=425$.
X: $192-105=87$.
S: Both angles are acute and $\frac{87}{425}>0$, so $\alpha+\beta$ is in $[0,\pi]$ and $\alpha+\beta=\cos^{-1}\frac{87}{425}$. $\blacksquare$
C: u9-sum-formulas
X: $\alpha,\beta\in\left(0,\frac\pi2\right)$, so $\alpha+\beta\in(0,\pi)$: the range of $\cos^{-1}$.
X: Cosine is one-to-one on $[0,\pi]$, so equal cosines mean equal angles.
A: Shown.

#Q 9.2 2
Q: Prove that $\cos^{-1}\frac7{25}-\cos^{-1}\frac5{13}=\cos^{-1}\frac{323}{325}$.
T: u9-sum-formulas, u9-triangle
S: $\alpha=\cos^{-1}\frac7{25}$: $\sin\alpha=\frac{24}{25}$. $\ \beta=\cos^{-1}\frac5{13}$: $\sin\beta=\frac{12}{13}$.
C: u9-triangle
X: $\cos\alpha=\frac7{25}$: $\sin\alpha=\sqrt{1-\frac{49}{625}}=\frac{24}{25}$.
X: $\cos\beta=\frac5{13}$: $\sin\beta=\sqrt{1-\frac{25}{169}}=\frac{12}{13}$.
S: $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta=\frac{35}{325}+\frac{288}{325}=\frac{323}{325}$.
C: f-compound
X: $\frac7{25}\cdot\frac5{13}=\frac{35}{325}$ and $\frac{24}{25}\cdot\frac{12}{13}=\frac{288}{325}$.
X: $35+288=323$.
S: $\alpha>\beta$ (smaller cosine means larger angle), so $\alpha-\beta\in[0,\pi]$ and equals $\cos^{-1}\frac{323}{325}$. $\blacksquare$
X: $\frac7{25}=0.28<\frac5{13}\approx0.38$, and $\cos$ decreases on $[0,\pi]$, so $\alpha>\beta$.
X: So $\alpha-\beta\in\left(0,\frac\pi2\right)$, inside the range of $\cos^{-1}$.
A: Shown.

#Q 9.2 3
Q: Prove that $\tan^{-1}\frac34+\tan^{-1}\frac35-\tan^{-1}\frac8{19}=\frac\pi4$.
T: u9-sum-formulas
S: First two: $\tan^{-1}\dfrac{\frac34+\frac35}{1-\frac9{20}}=\tan^{-1}\dfrac{27/20}{11/20}=\tan^{-1}\dfrac{27}{11}$.
C: u9-sum-formulas
X: $\tan^{-1}a+\tan^{-1}b=\tan^{-1}\dfrac{a+b}{1-ab}$ when $ab<1$; here $ab=\frac9{20}<1$.
X: $\frac34+\frac35=\frac{15+12}{20}=\frac{27}{20}$; $1-\frac9{20}=\frac{11}{20}$.
X: $\frac{27}{20}\div\frac{11}{20}=\frac{27}{11}$.
S: Subtract: $\tan^{-1}\dfrac{27}{11}-\tan^{-1}\dfrac8{19}=\tan^{-1}\dfrac{\frac{27}{11}-\frac8{19}}{1+\frac{216}{209}}=\tan^{-1}\dfrac{(513-88)/209}{425/209}=\tan^{-1}1=\dfrac\pi4$. $\blacksquare$
X: $\tan^{-1}a-\tan^{-1}b=\tan^{-1}\dfrac{a-b}{1+ab}$.
X: $\frac{27}{11}-\frac8{19}=\frac{27\cdot19-8\cdot11}{209}=\frac{513-88}{209}=\frac{425}{209}$.
X: $1+\frac{27\cdot8}{11\cdot19}=1+\frac{216}{209}=\frac{425}{209}$; the ratio is $1$.
A: Shown.

#Q 9.2 4
Q: Prove that $\sin^{-1}\frac{12}{13}-\sin^{-1}\frac35=\sin^{-1}\frac{33}{65}$.
T: u9-sum-formulas, u9-triangle
S: $\sin^{-1}x-\sin^{-1}y=\sin^{-1}\left(x\sqrt{1-y^2}-y\sqrt{1-x^2}\right)$ with $x=\frac{12}{13}$, $y=\frac35$.
C: u9-sum-formulas
X: $\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$, with $\cos=\sqrt{1-\sin^2}$ for acute angles.
X: $\sqrt{1-\frac9{25}}=\frac45$ and $\sqrt{1-\frac{144}{169}}=\frac5{13}$.
S: $\frac{12}{13}\cdot\frac45-\frac35\cdot\frac5{13}=\frac{48-15}{65}=\frac{33}{65}$. $\blacksquare$
X: $\frac{12}{13}\cdot\frac45=\frac{48}{65}$; $\frac35\cdot\frac5{13}=\frac{15}{65}$.
X: $48-15=33$. Both angles are acute and the larger is first, so the difference is in $\left[0,\frac\pi2\right]$.
A: Shown.

#Q 9.2 5
Q: Prove that $\sin^{-1}\frac45+\cos^{-1}\frac{12}{13}=\sin^{-1}\frac{63}{65}$.
T: u9-sum-formulas, u9-triangle
S: Convert: $\cos^{-1}\frac{12}{13}=\sin^{-1}\frac5{13}$ (5–12–13 triangle).
C: u9-triangle
X: $\cos\beta=\frac{12}{13}$ with $\beta$ acute: $\sin\beta=\sqrt{1-\frac{144}{169}}=\frac5{13}$.
S: $\sin^{-1}\frac45+\sin^{-1}\frac5{13}=\sin^{-1}\left(\frac45\cdot\frac{12}{13}+\frac5{13}\cdot\frac35\right)=\sin^{-1}\frac{48+15}{65}=\sin^{-1}\frac{63}{65}$. $\blacksquare$
C: u9-sum-formulas
X: $\sin^{-1}x+\sin^{-1}y=\sin^{-1}\left(x\sqrt{1-y^2}+y\sqrt{1-x^2}\right)$ (valid here since $x^2+y^2=\frac{16}{25}+\frac{25}{169}<1$).
X: $\sqrt{1-\frac{25}{169}}=\frac{12}{13}$ and $\sqrt{1-\frac{16}{25}}=\frac35$.
X: $\frac{48}{65}+\frac{15}{65}=\frac{63}{65}$.
A: Shown.

#Q 9.2 6
Q: Prove that $\sin^{-1}\frac35+2\tan^{-1}\frac14=\cos^{-1}\frac{36}{85}$.
T: u9-sum-formulas, u9-double, u9-triangle
S: $2\tan^{-1}\frac14=\tan^{-1}\dfrac{1/2}{1-1/16}=\tan^{-1}\dfrac8{15}$.
C: u9-double
X: $2\tan^{-1}x=\tan^{-1}\dfrac{2x}{1-x^2}$ for $|x|<1$.
X: $2\cdot\frac14=\frac12$; $1-\frac1{16}=\frac{15}{16}$; $\frac12\cdot\frac{16}{15}=\frac8{15}$.
S: $\sin^{-1}\frac35=\tan^{-1}\frac34$. Sum: $\tan^{-1}\dfrac{\frac34+\frac8{15}}{1-\frac{24}{60}}=\tan^{-1}\dfrac{77/60}{36/60}=\tan^{-1}\dfrac{77}{36}$.
C: u9-triangle, u9-sum-formulas
X: $\sin\theta=\frac35$: 3–4–5 triangle, so $\tan\theta=\frac34$.
X: $\frac34+\frac8{15}=\frac{45+32}{60}=\frac{77}{60}$; $\frac34\cdot\frac8{15}=\frac{24}{60}$; $1-\frac{24}{60}=\frac{36}{60}$.
S: The triangle with opposite 77 and adjacent 36 has hypotenuse $\sqrt{5929+1296}=85$, so $\tan^{-1}\frac{77}{36}=\cos^{-1}\frac{36}{85}$. $\blacksquare$
X: $77^2=5929$, $36^2=1296$, sum $7225=85^2$.
X: $\cos=\frac{\text{adjacent}}{\text{hypotenuse}}=\frac{36}{85}$; the angle is acute, so it matches $\cos^{-1}\frac{36}{85}$.
A: Shown.

#Q 9.2 7
Q: Prove that $\sin^{-1}\frac1{\sqrt2}+\sin^{-1}\frac1{\sqrt5}+\sin^{-1}\frac1{\sqrt{10}}=\frac\pi2$.
T: u9-sum-formulas, u9-triangle
S: Convert to $\tan^{-1}$: $\sin^{-1}\frac1{\sqrt5}=\tan^{-1}\frac12$ and $\sin^{-1}\frac1{\sqrt{10}}=\tan^{-1}\frac13$; also $\sin^{-1}\frac1{\sqrt2}=\frac\pi4$.
C: u9-triangle
X: $\sin\theta=\frac1{\sqrt5}$: opposite 1, hypotenuse $\sqrt5$, adjacent $\sqrt{5-1}=2$, so $\tan\theta=\frac12$.
X: $\sin\phi=\frac1{\sqrt{10}}$: adjacent $\sqrt{10-1}=3$, so $\tan\phi=\frac13$.
X: $\sin\frac\pi4=\frac1{\sqrt2}$.
S: $\tan^{-1}\frac12+\tan^{-1}\frac13=\tan^{-1}\dfrac{5/6}{5/6}=\tan^{-1}1=\frac\pi4$.
C: u9-sum-formulas
X: $\frac12+\frac13=\frac56$; $1-\frac12\cdot\frac13=1-\frac16=\frac56$.
X: $\frac{5/6}{5/6}=1$, and $\tan^{-1}1=\frac\pi4$.
S: Total $=\frac\pi4+\frac\pi4=\frac\pi2$. $\blacksquare$
A: Shown.

#Q 9.2 8
Q: Prove that $\tan^{-1}\frac17+2\tan^{-1}\frac13=\frac\pi4$.
T: u9-sum-formulas, u9-double
S: $2\tan^{-1}\frac13=\tan^{-1}\dfrac{2/3}{1-1/9}=\tan^{-1}\dfrac34$.
C: u9-double
X: $2\tan^{-1}x=\tan^{-1}\dfrac{2x}{1-x^2}$: $\frac{2/3}{8/9}=\frac23\cdot\frac98=\frac34$.
S: $\tan^{-1}\frac17+\tan^{-1}\frac34=\tan^{-1}\dfrac{\frac17+\frac34}{1-\frac3{28}}=\tan^{-1}\dfrac{25/28}{25/28}=\tan^{-1}1=\frac\pi4$. $\blacksquare$
C: u9-sum-formulas
X: $\frac17+\frac34=\frac{4+21}{28}=\frac{25}{28}$.
X: $1-\frac17\cdot\frac34=1-\frac3{28}=\frac{25}{28}$; ratio $1$.
A: Shown.

#Q 9.2 9
Q: Prove that $\tan^{-1}\frac{10}3-\tan^{-1}\frac7{13}+\tan^{-1}\frac95-\tan^{-1}\frac27=\frac\pi2$.
T: u9-sum-formulas
S: Pair the first two: $\tan^{-1}\dfrac{\frac{10}3-\frac7{13}}{1+\frac{70}{39}}=\tan^{-1}\dfrac{109/39}{109/39}=\tan^{-1}1=\frac\pi4$.
C: u9-sum-formulas
X: $\frac{10}3-\frac7{13}=\frac{130-21}{39}=\frac{109}{39}$.
X: $1+\frac{10}3\cdot\frac7{13}=1+\frac{70}{39}=\frac{109}{39}$; ratio $1$.
S: Pair the last two: $\tan^{-1}\dfrac{\frac95-\frac27}{1+\frac{18}{35}}=\tan^{-1}\dfrac{53/35}{53/35}=\frac\pi4$.
X: $\frac95-\frac27=\frac{63-10}{35}=\frac{53}{35}$.
X: $1+\frac95\cdot\frac27=1+\frac{18}{35}=\frac{53}{35}$; ratio $1$.
S: Total $=\frac\pi4+\frac\pi4=\frac\pi2$. $\blacksquare$
A: Shown.

#Q 9.2 10
Q: Prove that $\sec^2\left(\tan^{-1}\frac14\right)+\csc^2\left(\cot^{-1}\frac25\right)=\frac{889}{400}$.
T: u9-inverse-trig, f-trig-identities
S: $\sec^2\theta=1+\tan^2\theta$: with $\tan\theta=\frac14$, $\ \sec^2\theta=1+\frac1{16}=\frac{17}{16}$.
C: f-trig-identities
X: Let $\theta=\tan^{-1}\frac14$, so $\tan\theta=\frac14$.
X: From $\sin^2\theta+\cos^2\theta=1$, divide by $\cos^2\theta$: $\tan^2\theta+1=\sec^2\theta$.
X: $\tan^2\theta=\frac1{16}$, so $\sec^2\theta=\frac{17}{16}$.
S: $\csc^2\phi=1+\cot^2\phi$: with $\cot\phi=\frac25$, $\ \csc^2\phi=1+\frac4{25}=\frac{29}{25}$.
X: Divide $\sin^2+\cos^2=1$ by $\sin^2\phi$: $1+\cot^2\phi=\csc^2\phi$.
X: $\cot^2\phi=\frac4{25}$, so $\csc^2\phi=\frac{29}{25}$.
S: Sum: $\frac{17}{16}+\frac{29}{25}=\frac{425+464}{400}=\frac{889}{400}$. $\blacksquare$
X: LCD of 16 and 25 is 400: $\frac{17\cdot25}{400}+\frac{29\cdot16}{400}$.
X: $425+464=889$.
A: Shown.

#Q 9.2 14
Q: Prove that $2\tan^{-1}x=\cos^{-1}\dfrac{1-x^2}{1+x^2}$ (for $x\ge0$).
N: For negative $x$ the left side is negative while $\cos^{-1}$ is never negative, so the identity needs $x\ge0$.
T: u9-double, f-compound
S: Let $\alpha=\tan^{-1}x$ (so $0\le\alpha<\frac\pi2$ when $x\ge0$).
C: u9-inverse-trig
X: $\tan\alpha=x$, and $x\ge0$ puts $\alpha$ in $\left[0,\frac\pi2\right)$.
S: $\cos2\alpha=\dfrac{1-\tan^2\alpha}{1+\tan^2\alpha}=\dfrac{1-x^2}{1+x^2}$.
W: Divide $\cos^2\alpha-\sin^2\alpha$ by $\cos^2\alpha+\sin^2\alpha=1$, then divide top and bottom by $\cos^2\alpha$.
C: f-compound
X: $\cos2\alpha=\cos^2\alpha-\sin^2\alpha=\dfrac{\cos^2\alpha-\sin^2\alpha}{\cos^2\alpha+\sin^2\alpha}$.
X: Divide top and bottom by $\cos^2\alpha$: $\dfrac{1-\tan^2\alpha}{1+\tan^2\alpha}$.
X: Replace $\tan\alpha$ by $x$.
S: $2\alpha\in[0,\pi)$, inside the range of $\cos^{-1}$, so $2\alpha=\cos^{-1}\dfrac{1-x^2}{1+x^2}$. $\blacksquare$
X: $0\le\alpha<\frac\pi2\Rightarrow0\le2\alpha<\pi$.
X: $\cos^{-1}$ returns the angle in $[0,\pi]$ with that cosine, which is $2\alpha$.
A: Shown (for $x\ge0$).

#Q 9.2 15
Q: Prove that $\cos(\sin^{-1}x)=\sqrt{1-x^2}$.
ref: printed as the second Q14
T: u9-inverse-trig, f-trig-identities
S: Let $\alpha=\sin^{-1}x$, so $\sin\alpha=x$ with $-\frac\pi2\le\alpha\le\frac\pi2$.
C: u9-inverse-trig
X: The range of $\sin^{-1}$ is $\left[-\frac\pi2,\frac\pi2\right]$.
S: In this range $\cos\alpha\ge0$, so $\cos\alpha=\sqrt{1-\sin^2\alpha}=\sqrt{1-x^2}$. $\blacksquare$
C: f-trig-identities
X: $\cos^2\alpha=1-\sin^2\alpha=1-x^2$, so $\cos\alpha=\pm\sqrt{1-x^2}$.
X: In Q I and Q IV cosine is positive (or zero), so take $+$.
A: Shown.

#Q 9.2 16
Q: Prove that $\tan^{-1}x+\cot^{-1}(x+1)=\tan^{-1}(x^2+x+1)$.
ref: printed as Q15
T: u9-sum-formulas, u9-relations
S: For $x+1>0$, $\cot^{-1}(x+1)=\tan^{-1}\dfrac1{x+1}$.
C: u9-relations
X: $\cot\theta=x+1\Rightarrow\tan\theta=\frac1{x+1}$.
X: For $x+1>0$ both angles are in $\left(0,\frac\pi2\right)$, so the two forms agree.
S: $\tan^{-1}x+\tan^{-1}\dfrac1{x+1}=\tan^{-1}\dfrac{x+\frac1{x+1}}{1-\frac{x}{x+1}}=\tan^{-1}\dfrac{\frac{x^2+x+1}{x+1}}{\frac{1}{x+1}}=\tan^{-1}(x^2+x+1)$. $\blacksquare$
C: u9-sum-formulas
X: Numerator: $x+\frac1{x+1}=\frac{x(x+1)+1}{x+1}=\frac{x^2+x+1}{x+1}$.
X: Denominator: $1-\frac{x}{x+1}=\frac{x+1-x}{x+1}=\frac1{x+1}$.
X: Divide: the $(x+1)$'s cancel, leaving $x^2+x+1$.
A: Shown.

#Q 9.2 19
Q: If $\tan^{-1}x+\tan^{-1}y+\tan^{-1}z=\pi$, show that $x+y+z=xyz$.
ref: printed as Q18
T: u9-sum-formulas
S: $\tan^{-1}x+\tan^{-1}y=\pi-\tan^{-1}z$. Take the tangent of both sides.
C: u9-sum-formulas
X: Move $\tan^{-1}z$ to the right side.
S: Left: $\dfrac{x+y}{1-xy}$. Right: $\tan(\pi-\tan^{-1}z)=-z$.
C: f-quadrants
X: $\tan(A+B)=\dfrac{\tan A+\tan B}{1-\tan A\tan B}$ with $\tan A=x$, $\tan B=y$.
X: $\tan(\pi-\theta)=-\tan\theta$ (Q II), so $\tan(\pi-\tan^{-1}z)=-z$.
S: $\dfrac{x+y}{1-xy}=-z\Rightarrow x+y=-z+xyz\Rightarrow x+y+z=xyz$. $\blacksquare$
X: Multiply both sides by $1-xy$: $x+y=-z(1-xy)=-z+xyz$.
X: Add $z$ to both sides.
A: Shown.
`);

M12.addMCQs(9, String.raw`
#M
c: u9-inverse-trig
Q: The principal range of $\cos^{-1}x$ is
O: $\left[-\frac\pi2,\frac\pi2\right]$
O*: $[0,\pi]$
O: $(0,\pi)$
O: $\left(-\frac\pi2,\frac\pi2\right)$
E: Cosine is one-to-one on $[0,\pi]$.

#M
c: u9-inverse-trig
Q: The domain of $\sin^{-1}x$ is
O*: $[-1,1]$
O: $\R$
O: $[0,\pi]$
O: $|x|\ge1$
E: $\sin x$ only takes values from $-1$ to $1$.

#M
c: u9-principal-value
Q: $\tan^{-1}(-1)=$
O: $\frac{3\pi}4$
O*: $-\frac\pi4$
O: $\frac\pi4$
O: $\frac{5\pi}4$
E: The range of $\tan^{-1}$ is $\left(-\frac\pi2,\frac\pi2\right)$.

#M
c: u9-principal-value
Q: $\cos^{-1}(-1)=$
O: $-\pi$
O: $0$
O*: $\pi$
O: $\frac{\pi}{2}$
E: $\cos\pi=-1$ and $\pi$ lies in the range $[0,\pi]$.

#M
c: u9-relations
Q: $\sin^{-1}x+\cos^{-1}x=$
O: $0$
O: $\pi$
O*: $\frac\pi2$
O: $1$
E: The two angles are complementary.

#M
c: u9-relations
Q: $\csc^{-1}x$ equals
O*: $\sin^{-1}\frac1x$
O: $\frac{1}{\sin^{-1}x}$
O: $\cos^{-1}\frac1x$
O: $\frac{1}{\sin x}$
E: If $\csc y=x$ then $\sin y=\frac1x$.

#M
c: u9-sum-formulas
Q: $\tan^{-1}x+\tan^{-1}y=$ (for $xy<1$)
O: $\tan^{-1}\frac{x+y}{1+xy}$
O*: $\tan^{-1}\frac{x+y}{1-xy}$
O: $\tan^{-1}(x+y)$
O: $\tan^{-1}\frac{x-y}{1+xy}$
E: From $\tan(\alpha+\beta)$.

#M
c: u9-double
Q: $2\tan^{-1}\frac12=$
O: $\tan^{-1}1$
O*: $\tan^{-1}\frac43$
O: $\tan^{-1}\frac34$
O: $\tan^{-1}2$
E: $\frac{2\cdot\frac12}{1-\frac14}=\frac43$.

#M
c: u9-domain
Q: The domain of $\sec^{-1}x$ is
O: $[-1,1]$
O*: $(-\infty,-1]\cup[1,\infty)$
O: $\R$
O: $(0,\pi)$
E: $|\sec x|\ge1$ always.
`);
