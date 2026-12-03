/* Unit 4 · Differential Equations */
M12.addConcepts(4, String.raw`
#C u4-de-basics Differential equations: order and degree
pre: u2-higher
R: A differential equation contains a derivative of the unknown function. Its **order** is the highest derivative present; its **degree** is the power of that highest derivative once the equation is a polynomial in the derivatives.
B: **Order**: look for the highest derivative. $y'''$ makes the order 3.
**Degree**: the exponent of that highest-order derivative, *after* clearing radicals and fractions in the derivatives. If a derivative sits inside a function such as $\sin(y')$, $e^{y'}$ or $\ln y''$, the equation is not a polynomial in the derivatives and the degree is **not defined**.
Functions of $x$ or $y$ themselves (like $e^y\sin x$) do not affect the degree.
X: First-order, first-degree equations can be written $\frac{dy}{dx}=f(x,y)$ or $M(x,y)\,dx+N(x,y)\,dy=0$. Unit 4 studies two kinds: separable and homogeneous.
E: $(y''')^2+(y')^4=x$: highest derivative $y'''$ (order 3), raised to the power 2 (degree 2).
E: $e^{y''}+y=x$: order 2; degree not defined because $y''$ is inside the exponential.
M: The degree is the power of the **highest-order** derivative, not the largest power anywhere.

#C u4-solution Solutions, general solutions and initial value problems
pre: u4-de-basics, u3-antiderivative
R: A solution is a function that satisfies the equation. The general solution of a first-order equation has one arbitrary constant; an initial condition $y(x_0)=y_0$ fixes it (a particular solution).
B: Solving $\frac{dy}{dx}=f(x,y)$ means finding every $y$ that makes the equation true. Because integration produces a constant, the general solution is a whole family of curves.
An **initial value problem (IVP)** gives one point $(x_0,y_0)$ on the curve; substitute it into the general solution to find the constant.
X: You can always check a solution by differentiating it and substituting back into the equation.
E: $\frac{dy}{dx}=2x$, $y(0)=3$: the general solution is $y=x^2+C$; at $x=0$, $3=C$, so $y=x^2+3$.
M: Finding $C$ before integrating (the constant appears only after integration).

#C u4-separable Separable equations
pre: u4-solution, u3-integral-rules
R: If $\frac{dy}{dx}=g(x)h(y)$, separate: $\frac{dy}{h(y)}=g(x)\,dx$, then integrate both sides and add one constant.
F: $$\frac{dy}{dx}=g(x)\,h(y)\quad\Longrightarrow\quad \int\frac{dy}{h(y)}=\int g(x)\,dx+C$$
B: **Steps:**
1. Move every $y$ (with $dy$) to one side and every $x$ (with $dx$) to the other.
2. Integrate both sides.
3. Add a single constant (on one side).
4. Simplify; if asked, solve for $y$.
It helps to write the constant as $\ln|C|$ when the other terms are logarithms, so that the answer can be combined: $\ln|y|=\ln|x|+\ln|C|\Rightarrow y=Cx$.
X: Recognising separability: the right side must factor into (function of $x$) $\times$ (function of $y$). For example $e^{x-y}=e^x\cdot e^{-y}$ is separable, but $\ln x-\ln y$ is a difference, not a product, so it is not separable (it is homogeneous instead).
E: $\frac{dy}{dx}=y\cos x$: $\frac{dy}{y}=\cos x\,dx\Rightarrow\ln|y|=\sin x+C\Rightarrow y=Ae^{\sin x}$.
M: Writing two constants, one on each side. One is enough.

#C u4-homogeneous Homogeneous equations
pre: u4-separable
R: If $\frac{dy}{dx}$ can be written as a function of $\frac yx$, substitute $y=vx$ (so $\frac{dy}{dx}=v+x\frac{dv}{dx}$); the equation becomes separable in $v$ and $x$.
F: $$y=vx,\qquad \frac{dy}{dx}=v+x\frac{dv}{dx}$$
B: **Test:** every term in the numerator and denominator has the same total degree in $x$ and $y$ (e.g. $x^2$, $xy$, $y^2$ are all degree 2). Equivalently, replacing $x$ by 1 and $y$ by $v$ leaves a function of $v$ only.
**Steps:**
1. Put $\frac{dy}{dx}=F(v)$, with $v=\frac yx$.
2. Replace $\frac{dy}{dx}$ by $v+x\frac{dv}{dx}$.
3. Separate: $\frac{dv}{F(v)-v}=\frac{dx}{x}$.
4. Integrate, then replace $v$ by $\frac yx$.
X: Why $v+xv'$? Differentiate $y=vx$ with the product rule: $y'=v\cdot1+x\cdot v'$.
E: $\frac{dy}{dx}=\frac{x+y}{y-x}=\frac{1+v}{v-1}$. Then $v+xv'=\frac{1+v}{v-1}$ gives $xv'=\frac{1+2v-v^2}{v-1}$, which separates.
M: Forgetting the $v$ in $v+xv'$, so the $v$ terms do not cancel properly.

#C u4-growth-decay Growth and decay: $\frac{dN}{dt}=kN$
pre: u4-separable, f-logs, f-e-number
R: Separating $\frac{dN}{dt}=kN$ gives $N=N_0e^{kt}$; use the data to find $N_0$ and $k$, then predict.
F: $$\frac{dN}{dt}=kN\ \Longrightarrow\ N(t)=N_0e^{kt},\qquad k=\frac1t\ln\frac{N(t)}{N_0}$$
B: "The rate of change of $N$ is proportional to $N$" translates to $\frac{dN}{dt}=kN$, with $k>0$ for growth and $k<0$ for decay.
**Derivation:** $\frac{dN}N=k\,dt\Rightarrow\ln N=kt+c\Rightarrow N=e^{c}e^{kt}=N_0e^{kt}$, where $N_0=N(0)$.
**Steps for a word problem:**
1. Choose $t=0$ (often "now" or "initially").
2. Use one data point to find $k$: $e^{kt}=\frac{N}{N_0}$.
3. Use the formula to answer the question (future, past or time).
A useful shortcut: $e^{kt}=\left(e^{k}\right)^t$, so if $e^{5k}=0.9$ then $N(t)=N_0(0.9)^{t/5}$.
X: Times in the past are negative if $t=0$ is "now". For example, "two hours ago" is $t=-2$.
E: $N(0)=500$, $N(4)=800$: $e^{4k}=1.6$, so $N(t)=500(1.6)^{t/4}$.
M: Mixing up which moment is $t=0$.

#C u4-half-life Half-life
pre: u4-growth-decay
R: The half-life $T$ is the time for a decaying amount to halve: $m=m_0\left(\frac12\right)^{t/T}$, and the decay constant is $k=\frac{\ln2}{T}$.
F: $$m(t)=m_0e^{-kt}=m_0\Big(\tfrac12\Big)^{t/T},\qquad k=\frac{\ln2}{T}$$
B: After one half-life, $\frac12$ remains; after two, $\frac14$; after $n$ half-lives, $\left(\frac12\right)^n$.
So 200 g with a half-life of 5 h becomes 100, 50, 25 g after 5, 10, 15 h.
M: The amount after 3 half-lives is $\frac18$ of the original, not $\frac13$.

#C u4-motion-de Motion as a differential equation
pre: u4-solution
R: $\frac{dv}{dt}=a(t)$ and $\frac{ds}{dt}=v(t)$ are first-order differential equations: integrate and use the initial values.
B: Given the acceleration, integrate once for velocity (use $v(0)$) and again for position (use $s(0)$).
E: $a=6t$, $v(0)=2$: $v=3t^2+2$.
`);

M12.addQuestions(4, String.raw`
#Q 4.1 1
Q: Find the order and degree (if defined) of: (i) $y'''+7y''-9xyy'+x^2y=0$ (ii) $(y'')^3+y'=1$ (iii) $y''+\sin(y')=0$ (iv) $y'+e^y\sin x=0$.
T: u4-de-basics
S: (i) The highest derivative is $y'''$, appearing to the first power: **order 3, degree 1**.
C: u4-de-basics
X: Order = the highest derivative present. Here $y'''$ (third derivative): order 3.
X: Degree = the power of that highest derivative once the equation is a polynomial in the derivatives. $y'''$ appears as $(y''')^1$: degree 1.
X: The term $-9xyy'$ has $y'$ to the first power and does not change the order or degree.
S: (ii) The highest derivative is $y''$, raised to the power 3: **order 2, degree 3**.
X: Highest derivative: $y''$, so order 2.
X: It appears as $(y'')^3$, so degree 3.
S: (iii) The highest derivative is $y''$ (order 2), but $y'$ appears inside $\sin$, so the equation is not a polynomial in the derivatives: **degree not defined**.
W: The degree only makes sense when every derivative appears in a polynomial way.
!:
X: Highest derivative $y''$: order 2.
X: $\sin(y')=y'-\dfrac{(y')^3}{3!}+\dots$ is not a polynomial in $y'$.
X: So the equation cannot be written as a polynomial in the derivatives, and the degree is undefined.
S: (iv) Only $y'$ appears, to the first power: **order 1, degree 1**. ($e^y$ is a function of $y$, not of a derivative, so it does not affect the degree.)
X: Only $y'$ appears: order 1, power 1.
X: $e^y\sin x$ contains no derivatives.
A: (i) 3, 1 (ii) 2, 3 (iii) 2, not defined (iv) 1, 1.

#Q 4.2 1
Q: Which of the following are separable and which are homogeneous? (i) $x\frac{dy}{dx}=1+y$ (ii) $x^2(2y+1)\,dy-dx=0$ (iii) $(2xy+x^2)\,dy-y^2\,dx=0$ (iv) $\frac{dy}{dx}=e^{x-y}$ (v) $\frac{dT}{dt}+k(T-T_m)=0$ (vi) $\frac{dy}{dx}=\ln x-\ln y$, $x,y>0$
T: u4-separable, u4-homogeneous
S: (i) $\dfrac{dy}{1+y}=\dfrac{dx}{x}$: **separable**.
C: u4-separable
X: Separable means we can bring all $y$'s to one side with $dy$ and all $x$'s to the other with $dx$.
X: Divide $x\,dy=(1+y)\,dx$ by $x(1+y)$: $\dfrac{dy}{1+y}=\dfrac{dx}x$ ✓.
S: (ii) $(2y+1)\,dy=\dfrac{dx}{x^2}$: **separable**.
X: $x^2(2y+1)\,dy=dx$; divide by $x^2$: $(2y+1)\,dy=\dfrac{dx}{x^2}$ ✓.
S: (iii) $\dfrac{dy}{dx}=\dfrac{y^2}{2xy+x^2}$: every term has degree 2, so it is a function of $\frac yx$: **homogeneous**.
C: u4-homogeneous
X: $(2xy+x^2)dy=y^2dx\Rightarrow\dfrac{dy}{dx}=\dfrac{y^2}{2xy+x^2}$.
X: $y^2$, $xy$ and $x^2$ all have degree 2: divide top and bottom by $x^2$: $\dfrac{(y/x)^2}{2(y/x)+1}$.
X: This depends only on $\frac yx$, which is the test for homogeneous.
S: (iv) $e^{x-y}=e^x\cdot e^{-y}$, so $e^y\,dy=e^x\,dx$: **separable**.
X: $e^{x-y}=e^x\cdot e^{-y}=\dfrac{e^x}{e^y}$.
X: Multiply by $e^y\,dx$: $e^y\,dy=e^x\,dx$ ✓.
S: (v) $\dfrac{dT}{T-T_m}=-k\,dt$: **separable**.
X: $\dfrac{dT}{dt}=-k(T-T_m)$.
X: Divide by $T-T_m$ and multiply by $dt$: $\dfrac{dT}{T-T_m}=-k\,dt$ ✓.
S: (vi) $\ln x-\ln y=\ln\dfrac xy=-\ln\dfrac yx$, a function of $\frac yx$: **homogeneous** (it is a difference, not a product, so it does not separate).
!:
X: $\ln x-\ln y=\ln\dfrac xy$, a function of $\dfrac yx$ (since $\dfrac xy=1\div\dfrac yx$): homogeneous.
X: It is a difference $\ln x-\ln y$, not a product $f(x)g(y)$, so the variables cannot be separated.
A: Separable: (i), (ii), (iv), (v). Homogeneous: (iii), (vi).

#Q 4.2 2
Q: Find the general solution of $\dfrac{dy}{dx}=\left(\dfrac{1-y^2}{1-x^2}\right)^{1/2}$.
T: u4-separable, u3-special-forms
S: Separate: $\dfrac{dy}{\sqrt{1-y^2}}=\dfrac{dx}{\sqrt{1-x^2}}$.
C: u4-separable
X: $\dfrac{dy}{dx}=\dfrac{\sqrt{1-y^2}}{\sqrt{1-x^2}}$.
X: Divide both sides by $\sqrt{1-y^2}$ and multiply by $dx$.
S: Integrate: $\sin^{-1}y=\sin^{-1}x+C$.
C: u3-special-forms
X: $\displaystyle\int\frac{dy}{\sqrt{1-y^2}}=\sin^{-1}y$ and $\displaystyle\int\frac{dx}{\sqrt{1-x^2}}=\sin^{-1}x$.
X: One constant $C$ is enough (the two constants combine).
A: $\sin^{-1}y-\sin^{-1}x=C$.

#Q 4.2 3
Q: Find the general solution of $\dfrac{dy}{dx}=e^{x-y}$.
T: u4-separable
S: $e^{x-y}=\dfrac{e^x}{e^y}$, so $e^y\,dy=e^x\,dx$.
C: u4-separable, f-indices
X: $e^{x-y}=e^x\cdot e^{-y}=\dfrac{e^x}{e^y}$.
X: $\dfrac{dy}{dx}=\dfrac{e^x}{e^y}\Rightarrow e^y\,dy=e^x\,dx$.
S: Integrate: $e^y=e^x+C$.
X: $\displaystyle\int e^y\,dy=e^y$ and $\displaystyle\int e^x\,dx=e^x$.
X: Taking $\ln$: $y=\ln(e^x+C)$.
A: $e^y=e^x+C$ (or $y=\ln(e^x+C)$).

#Q 4.2 4
Q: Find the general solution of $\dfrac{dy}{dx}=\sqrt y\cos^2\sqrt y$.
T: u4-separable, u3-substitution
S: Separate: $\dfrac{dy}{\sqrt y\cos^2\sqrt y}=dx$, i.e. $\dfrac{\sec^2\sqrt y}{\sqrt y}\,dy=dx$.
C: u4-separable
X: Divide by $\sqrt y\cos^2\sqrt y$ and multiply by $dx$.
X: $\dfrac1{\cos^2\sqrt y}=\sec^2\sqrt y$.
S: With $u=\sqrt y$, $du=\dfrac{dy}{2\sqrt y}$: $\int\dfrac{\sec^2\sqrt y}{\sqrt y}dy=2\int\sec^2u\,du=2\tan\sqrt y$.
C: u3-substitution
X: $u=\sqrt y=y^{1/2}\Rightarrow du=\tfrac12y^{-1/2}dy=\dfrac{dy}{2\sqrt y}$.
X: So $\dfrac{dy}{\sqrt y}=2\,du$.
X: $\displaystyle\int2\sec^2u\,du=2\tan u=2\tan\sqrt y$; the right side gives $\displaystyle\int dx=x+C$.
A: $2\tan\sqrt y=x+C$.

#Q 4.2 5
Q: Find the general solution of $\sqrt x\,\dfrac{dy}{dx}=e^{y+\sqrt x}$.
T: u4-separable, u3-substitution
S: $e^{y+\sqrt x}=e^ye^{\sqrt x}$: separate: $e^{-y}\,dy=\dfrac{e^{\sqrt x}}{\sqrt x}\,dx$.
C: u4-separable
X: $e^{y+\sqrt x}=e^y\cdot e^{\sqrt x}$.
X: Divide by $e^y$: $e^{-y}\sqrt x\,\dfrac{dy}{dx}=e^{\sqrt x}$.
X: Divide by $\sqrt x$ and multiply by $dx$: $e^{-y}dy=\dfrac{e^{\sqrt x}}{\sqrt x}dx$.
S: Integrate: $-e^{-y}=2e^{\sqrt x}+C$ (using $u=\sqrt x$ on the right).
C: u3-substitution
X: $\displaystyle\int e^{-y}dy=-e^{-y}$.
X: $u=\sqrt x$, $du=\dfrac{dx}{2\sqrt x}$: $\displaystyle\int\frac{e^{\sqrt x}}{\sqrt x}dx=\int e^u\cdot2\,du=2e^{\sqrt x}$.
X: $-e^{-y}=2e^{\sqrt x}+C\Rightarrow e^{-y}+2e^{\sqrt x}=-C$, and $-C$ is just another constant.
A: $e^{-y}+2e^{\sqrt x}=C$.

#Q 4.2 6
Q: Find the general solution of $\dfrac{dy}{dx}=2x\sqrt{1-y^2}$.
T: u4-separable
S: $\dfrac{dy}{\sqrt{1-y^2}}=2x\,dx\Rightarrow\sin^{-1}y=x^2+C$.
C: u4-separable, u3-special-forms
X: Divide by $\sqrt{1-y^2}$, multiply by $dx$: $\dfrac{dy}{\sqrt{1-y^2}}=2x\,dx$.
X: $\displaystyle\int\frac{dy}{\sqrt{1-y^2}}=\sin^{-1}y$ and $\displaystyle\int2x\,dx=x^2$.
X: Take $\sin$ of both sides: $y=\sin(x^2+C)$.
A: $\sin^{-1}y=x^2+C$, i.e. $y=\sin(x^2+C)$.

#Q 4.2 7
Q: Find the general solution of $\dfrac{dy}{dx}=\dfrac{1+x}{(1-x)(1+x^2)}$.
T: u4-separable, u3-partial-fractions
S: $y=\displaystyle\int\frac{1+x}{(1-x)(1+x^2)}dx$. Partial fractions: $\dfrac{1+x}{(1-x)(1+x^2)}=\dfrac{A}{1-x}+\dfrac{Bx+C}{1+x^2}$.
C: u3-partial-fractions
X: $\dfrac{dy}{dx}$ depends on $x$ only, so $y$ is just the integral of the right side.
X: $1+x^2$ cannot be factorised, so its numerator is $Bx+C$.
S: $1+x=A(1+x^2)+(Bx+C)(1-x)$: $x=1\Rightarrow A=1$; $x^2$: $0=A-B\Rightarrow B=1$; constant: $1=A+C\Rightarrow C=0$.
X: $x=1$: $2=A(2)+0\Rightarrow A=1$.
X: Coefficient of $x^2$: left $0$, right $A-B$. So $B=A=1$.
X: Constant term: left $1$, right $A+C$. So $C=0$.
S: $y=\displaystyle\int\left(\frac1{1-x}+\frac{x}{1+x^2}\right)dx=-\ln|1-x|+\tfrac12\ln(1+x^2)+C$.
X: $\displaystyle\int\frac{dx}{1-x}=-\ln|1-x|$ (the inside has derivative $-1$).
X: $\displaystyle\int\frac{x}{1+x^2}dx=\frac12\ln(1+x^2)$.
X: $\tfrac12\ln(1+x^2)-\ln|1-x|=\ln\sqrt{1+x^2}-\ln|1-x|=\ln\dfrac{\sqrt{1+x^2}}{|1-x|}$.
A: $y=\ln\dfrac{\sqrt{1+x^2}}{|1-x|}+C$.

#Q 4.2 8
Q: Find the general solution of $x^2\,dx+(1-x^2)\,dy=0$.
T: u4-separable, u3-improper-fraction
S: $dy=\dfrac{x^2}{x^2-1}\,dx=\left(1+\dfrac{1}{x^2-1}\right)dx$.
C: u3-improper-fraction
X: $(1-x^2)\,dy=-x^2\,dx\Rightarrow dy=\dfrac{-x^2}{1-x^2}dx=\dfrac{x^2}{x^2-1}dx$.
X: $\dfrac{x^2}{x^2-1}=\dfrac{(x^2-1)+1}{x^2-1}=1+\dfrac{1}{x^2-1}$.
S: Integrate: $y=x+\dfrac12\ln\left|\dfrac{x-1}{x+1}\right|+C$.
C: u3-special-forms
X: $\displaystyle\int1\,dx=x$.
X: $\displaystyle\int\frac{dx}{x^2-1}=\frac12\ln\left|\frac{x-1}{x+1}\right|$ (standard form with $a=1$).
A: $y=x+\frac12\ln\left|\frac{x-1}{x+1}\right|+C$.

#Q 4.2 9
Q: Find the general solution of $y-x\dfrac{dy}{dx}=2\left(y^2+\dfrac{dy}{dx}\right)$.
T: u4-separable, u3-partial-fractions
S: Collect the derivative: $y-2y^2=(x+2)\dfrac{dy}{dx}$, so $\dfrac{dy}{y(1-2y)}=\dfrac{dx}{x+2}$.
C: u4-separable
X: Expand: $y-xy'=2y^2+2y'$.
X: Bring the $y'$ terms together: $y-2y^2=2y'+xy'=(x+2)y'$.
X: Divide by $y(1-2y)(x+2)$: $\dfrac{dy}{y(1-2y)}=\dfrac{dx}{x+2}$.
S: $\dfrac{1}{y(1-2y)}=\dfrac1y+\dfrac{2}{1-2y}$, which integrates to $\ln|y|-\ln|1-2y|$.
C: u3-partial-fractions
!:
X: $\dfrac1{y(1-2y)}=\dfrac Ay+\dfrac B{1-2y}$: $1=A(1-2y)+By$.
X: $y=0$: $A=1$. $\ y=\tfrac12$: $1=\tfrac B2\Rightarrow B=2$.
X: $\displaystyle\int\frac{2\,dy}{1-2y}=-\ln|1-2y|$ (the inside has derivative $-2$).
S: $\ln\left|\dfrac{y}{1-2y}\right|=\ln|x+2|+\ln|C|\Rightarrow\dfrac{y}{1-2y}=C(x+2)$.
X: $\ln|y|-\ln|1-2y|=\ln\left|\dfrac y{1-2y}\right|$.
X: Writing the constant as $\ln|C|$: $\ln|x+2|+\ln|C|=\ln|C(x+2)|$.
X: Remove the logs: $\dfrac y{1-2y}=C(x+2)$, then multiply by $1-2y$.
A: $y=C(x+2)(1-2y)$.

#Q 4.2 10
Q: Find the general solution of $\sec^2x\tan y\,dx+\sec^2y\tan x\,dy=0$.
T: u4-separable, u3-integral-rules
S: Divide by $\tan x\tan y$: $\dfrac{\sec^2x}{\tan x}dx+\dfrac{\sec^2y}{\tan y}dy=0$.
C: u4-separable
X: Dividing the first term: $\dfrac{\sec^2x\tan y}{\tan x\tan y}=\dfrac{\sec^2x}{\tan x}$.
X: Second term: $\dfrac{\sec^2y\tan x}{\tan x\tan y}=\dfrac{\sec^2y}{\tan y}$.
S: Each term is (derivative)/(function): $\ln|\tan x|+\ln|\tan y|=\ln|C|$.
C: u3-integral-rules
X: $(\tan x)'=\sec^2x$, so $\displaystyle\int\frac{\sec^2x}{\tan x}dx=\ln|\tan x|$; similarly in $y$.
X: $\ln|\tan x|+\ln|\tan y|=\ln|\tan x\tan y|$.
X: $\ln|\tan x\tan y|=\ln|C|\Rightarrow\tan x\tan y=C$.
A: $\tan x\tan y=C$.

#Q 4.2 11
Q: Find the general solution of $(e^{2x}+e^{-2x})\,dy+(e^{-2x}-e^{2x})\,dx=0$.
T: u4-separable, u3-integral-rules
S: $dy=\dfrac{e^{2x}-e^{-2x}}{e^{2x}+e^{-2x}}\,dx$.
C: u4-separable
X: $(e^{2x}+e^{-2x})\,dy=-(e^{-2x}-e^{2x})\,dx=(e^{2x}-e^{-2x})\,dx$.
X: Divide by $e^{2x}+e^{-2x}$.
S: The numerator is half the derivative of the denominator: $y=\tfrac12\ln(e^{2x}+e^{-2x})+C$.
C: u3-integral-rules
X: $\dfrac{d}{dx}(e^{2x}+e^{-2x})=2e^{2x}-2e^{-2x}=2(e^{2x}-e^{-2x})$.
X: So the top is $\tfrac12$ of the derivative of the bottom: $\displaystyle\int\frac{\frac12f'}{f}dx=\frac12\ln f$.
X: $e^{2x}+e^{-2x}>0$, so no absolute value is needed.
A: $y=\frac12\ln(e^{2x}+e^{-2x})+C$.

#Q 4.2 12
Q: Find the general solution of $x\sin x\,dx+\ln y\,dy=0$.
T: u4-separable, u3-by-parts
S: $\int\ln y\,dy=-\int x\sin x\,dx$.
C: u4-separable
X: $\ln y\,dy=-x\sin x\,dx$; integrate both sides.
S: Both by parts: $\int\ln y\,dy=y\ln y-y$ and $\int x\sin x\,dx=-x\cos x+\sin x$.
C: u3-by-parts
X: $\displaystyle\int\ln y\,dy$: $u=\ln y$, $v=y$: $y\ln y-\int y\cdot\frac1y\,dy=y\ln y-y$.
X: $\displaystyle\int x\sin x\,dx$: $u=x$, $v=-\cos x$: $-x\cos x+\int\cos x\,dx=-x\cos x+\sin x$.
S: So $y\ln y-y=x\cos x-\sin x+C$.
X: $-\displaystyle\int x\sin x\,dx=x\cos x-\sin x$.
X: Add $y$ to both sides for the final form.
A: $y\ln y=y+x\cos x-\sin x+C$.

#Q 4.2 13
Q: Find the general solution of $\dfrac{dy}{dx}=\cos^2\dfrac yx+\dfrac yx$.
T: u4-homogeneous
S: Put $y=vx$: $v+x\dfrac{dv}{dx}=\cos^2v+v\Rightarrow x\dfrac{dv}{dx}=\cos^2v$.
C: u4-homogeneous
X: The right side is a function of $\frac yx$: homogeneous. Put $y=vx$.
X: $\dfrac{dy}{dx}=v+x\dfrac{dv}{dx}$ (product rule on $vx$).
X: $v$ cancels from both sides: $x\dfrac{dv}{dx}=\cos^2v$.
S: Separate: $\sec^2v\,dv=\dfrac{dx}x\Rightarrow\tan v=\ln|x|+\ln|C|$.
C: u4-separable
X: Divide by $\cos^2v$ and by $x$: $\sec^2v\,dv=\dfrac{dx}x$.
X: $\displaystyle\int\sec^2v\,dv=\tan v$ and $\displaystyle\int\frac{dx}x=\ln|x|$.
X: $\ln|x|+\ln|C|=\ln|Cx|$; put $v=\frac yx$ back.
A: $\tan\frac yx=\ln|Cx|$.

#Q 4.2 14
Q: Find the general solution of $(y^2+2xy)\,dx+x^2\,dy=0$.
T: u4-homogeneous, u3-partial-fractions
S: $\dfrac{dy}{dx}=-\dfrac{y^2+2xy}{x^2}=-(v^2+2v)$ with $y=vx$.
C: u4-homogeneous
X: $x^2\,dy=-(y^2+2xy)\,dx\Rightarrow\dfrac{dy}{dx}=-\dfrac{y^2+2xy}{x^2}$.
X: Divide each term by $x^2$: $-\left(\dfrac{y^2}{x^2}+\dfrac{2y}{x}\right)=-(v^2+2v)$.
S: $v+xv'=-v^2-2v\Rightarrow xv'=-v(v+3)\Rightarrow\dfrac{dv}{v(v+3)}=-\dfrac{dx}x$.
X: $v+xv'=-v^2-2v\Rightarrow xv'=-v^2-3v=-v(v+3)$.
X: Separate: $\dfrac{dv}{v(v+3)}=-\dfrac{dx}{x}$.
S: $\dfrac1{v(v+3)}=\dfrac13\left(\dfrac1v-\dfrac1{v+3}\right)$: $\ \dfrac13\ln\left|\dfrac{v}{v+3}\right|=-\ln|x|+\ln|C|$.
C: u3-partial-fractions
!:
X: $1=A(v+3)+Bv$: $v=0$ gives $A=\tfrac13$; $v=-3$ gives $B=-\tfrac13$.
X: $\tfrac13\left(\ln|v|-\ln|v+3|\right)=\tfrac13\ln\left|\dfrac v{v+3}\right|$.
S: So $\dfrac v{v+3}=\dfrac{C}{x^3}$, and $\dfrac{v}{v+3}=\dfrac{y}{y+3x}$.
X: Multiply by 3: $\ln\left|\dfrac v{v+3}\right|=-3\ln|x|+3\ln|C|=\ln\left|\dfrac{C^3}{x^3}\right|$.
X: Rename $C^3$ as $C$: $\dfrac v{v+3}=\dfrac{C}{x^3}$.
X: $\dfrac{y/x}{y/x+3}=\dfrac{y}{y+3x}$ (multiply top and bottom by $x$).
X: Cross-multiply: $x^3y=C(y+3x)$.
A: $x^3y=C(y+3x)$.

#Q 4.2 15
Q: Find the general solution of $(x^2+3y^2)\,dx-2xy\,dy=0$.
T: u4-homogeneous
S: $\dfrac{dy}{dx}=\dfrac{x^2+3y^2}{2xy}=\dfrac{1+3v^2}{2v}$.
C: u4-homogeneous
X: $2xy\,dy=(x^2+3y^2)\,dx\Rightarrow\dfrac{dy}{dx}=\dfrac{x^2+3y^2}{2xy}$.
X: Divide top and bottom by $x^2$: $\dfrac{1+3v^2}{2v}$.
S: $v+xv'=\dfrac{1+3v^2}{2v}\Rightarrow xv'=\dfrac{1+v^2}{2v}\Rightarrow\dfrac{2v\,dv}{1+v^2}=\dfrac{dx}{x}$.
X: $xv'=\dfrac{1+3v^2}{2v}-v=\dfrac{1+3v^2-2v^2}{2v}=\dfrac{1+v^2}{2v}$.
X: Separate: $\dfrac{2v}{1+v^2}dv=\dfrac{dx}x$.
S: $\ln(1+v^2)=\ln|x|+\ln|C|\Rightarrow1+\dfrac{y^2}{x^2}=Cx$.
C: u3-integral-rules
X: $(1+v^2)'=2v$, so the left side integrates to $\ln(1+v^2)$.
X: $1+v^2=Cx$; put $v=\frac yx$: $1+\dfrac{y^2}{x^2}=Cx$.
X: Multiply by $x^2$: $x^2+y^2=Cx^3$.
A: $x^2+y^2=Cx^3$.

#Q 4.2 16
Q: Find the general solution of $(x^2+xy+y^2)\,dx-x^2\,dy=0$.
T: u4-homogeneous
S: $\dfrac{dy}{dx}=1+v+v^2$, so $v+xv'=1+v+v^2\Rightarrow xv'=1+v^2$.
C: u4-homogeneous
X: $\dfrac{dy}{dx}=\dfrac{x^2+xy+y^2}{x^2}=1+\dfrac yx+\dfrac{y^2}{x^2}=1+v+v^2$.
X: $v+xv'=1+v+v^2$; the $v$'s cancel: $xv'=1+v^2$.
S: $\dfrac{dv}{1+v^2}=\dfrac{dx}x\Rightarrow\tan^{-1}v=\ln|x|+\ln|C|$.
C: u3-special-forms
X: $\displaystyle\int\frac{dv}{1+v^2}=\tan^{-1}v$.
X: $\ln|x|+\ln|C|=\ln|Cx|$; put $v=\frac yx$.
A: $\tan^{-1}\frac yx=\ln|Cx|$.

#Q 4.2 17
Q: Find the general solution of $x\dfrac{dy}{dx}=xe^{-y/x}+y$.
T: u4-homogeneous
S: Divide by $x$: $\dfrac{dy}{dx}=e^{-v}+v$. Then $v+xv'=e^{-v}+v\Rightarrow xv'=e^{-v}$.
C: u4-homogeneous
X: $\dfrac{dy}{dx}=e^{-y/x}+\dfrac yx=e^{-v}+v$.
X: $v+xv'=e^{-v}+v\Rightarrow xv'=e^{-v}$.
S: $e^v\,dv=\dfrac{dx}x\Rightarrow e^v=\ln|x|+\ln|C|$.
X: Multiply by $e^v$ and divide by $x$: $e^v\,dv=\dfrac{dx}x$.
X: $\displaystyle\int e^v\,dv=e^v$; right side $\ln|Cx|$.
A: $e^{y/x}=\ln|Cx|$.

#Q 4.2 18
Q: Find the general solution of $x\dfrac{dy}{dx}-y=\dfrac{x^4+x^3y}{y^3-x^3}$.
T: u4-homogeneous, u3-improper-fraction
S: With $y=vx$: $xy'-y=x(v+xv')-vx=x^2v'$, and the right side is $\dfrac{x^4(1+v)}{x^3(v^3-1)}=\dfrac{x(1+v)}{v^3-1}$.
C: u4-homogeneous
!:
X: $y=vx\Rightarrow\dfrac{dy}{dx}=v+xv'$, so $x\dfrac{dy}{dx}-y=xv+x^2v'-vx=x^2v'$.
X: Top: $x^4+x^3(vx)=x^4(1+v)$. Bottom: $(vx)^3-x^3=x^3(v^3-1)$.
X: Right side: $\dfrac{x^4(1+v)}{x^3(v^3-1)}=\dfrac{x(1+v)}{v^3-1}$.
S: So $xv'=\dfrac{1+v}{v^3-1}\Rightarrow\dfrac{v^3-1}{v+1}\,dv=\dfrac{dx}{x}$.
X: $x^2v'=\dfrac{x(1+v)}{v^3-1}$; divide by $x$: $xv'=\dfrac{1+v}{v^3-1}$.
X: Multiply by $\dfrac{v^3-1}{1+v}$ and divide by $x$.
S: Divide: $\dfrac{v^3-1}{v+1}=v^2-v+1-\dfrac{2}{v+1}$.
C: u3-improper-fraction
X: $(v+1)(v^2-v+1)=v^3+1$.
X: $v^3-1=(v^3+1)-2$, so $\dfrac{v^3-1}{v+1}=v^2-v+1-\dfrac2{v+1}$.
S: Integrate: $\dfrac{v^3}3-\dfrac{v^2}2+v-2\ln|v+1|=\ln|x|+C$.
X: $\displaystyle\int(v^2-v+1)\,dv=\frac{v^3}3-\frac{v^2}2+v$.
X: $\displaystyle\int\frac{2}{v+1}dv=2\ln|v+1|$.
S: Multiply by $6$ and put $v=\frac yx$: $\dfrac{2y^3}{x^3}-\dfrac{3y^2}{x^2}+\dfrac{6y}x=12\ln\left|\dfrac{x+y}{x}\right|+6\ln|x|+C$, i.e.
$$2y^3-3xy^2+6x^2y=6x^3\ln\left|\frac{C(x+y)^2}{x}\right|.$$
X: $\times6$: $2v^3-3v^2+6v-12\ln|v+1|=6\ln|x|+C$.
X: $v+1=\dfrac{x+y}{x}$; move the log to the right: $2v^3-3v^2+6v=12\ln\left|\dfrac{x+y}x\right|+6\ln|x|+C$.
X: $12\ln\left|\dfrac{x+y}{x}\right|+6\ln|x|=6\ln\dfrac{(x+y)^2}{x^2}+6\ln|x|=6\ln\left|\dfrac{(x+y)^2}{x}\right|$; the constant becomes $6\ln|C|$.
X: Multiply by $x^3$: $2y^3-3xy^2+6x^2y=6x^3\ln\left|\dfrac{C(x+y)^2}{x}\right|$.
A: $2y^3-3xy^2+6x^2y=6x^3\ln\left|\dfrac{C(x+y)^2}{x}\right|$.

#Q 4.2 19
Q: Find the general solution of $y-x\dfrac{dy}{dx}=3\left(1+x\dfrac{dy}{dx}\right)$.
T: u4-separable
S: $y-3=4x\dfrac{dy}{dx}\Rightarrow\dfrac{dy}{y-3}=\dfrac{dx}{4x}$.
C: u4-separable
X: $y-xy'=3+3xy'\Rightarrow y-3=4xy'$.
X: Divide by $(y-3)\cdot4x$: $\dfrac{dy}{y-3}=\dfrac{dx}{4x}$.
S: $\ln|y-3|=\tfrac14\ln|x|+\ln|C|\Rightarrow y-3=Cx^{1/4}$.
X: $\displaystyle\int\frac{dy}{y-3}=\ln|y-3|$ and $\displaystyle\int\frac{dx}{4x}=\frac14\ln|x|$.
X: $\tfrac14\ln|x|=\ln|x|^{1/4}$, so $\ln|y-3|=\ln|Cx^{1/4}|$.
A: $y=3+Cx^{1/4}$.

#Q 4.2 20
Q: Find the general solution of $y\,dx+x\,dy=0$.
T: u4-separable
S: $\dfrac{dy}{y}=-\dfrac{dx}{x}\Rightarrow\ln|y|=-\ln|x|+\ln|C|$.
C: u4-separable
X: $x\,dy=-y\,dx$; divide by $xy$.
X: $\ln|y|+\ln|x|=\ln|C|\Rightarrow\ln|xy|=\ln|C|$.
S: (Or notice $y\,dx+x\,dy=d(xy)=0$.)
X: Product rule: $d(xy)=x\,dy+y\,dx$, so the equation says $d(xy)=0$.
X: Something with zero change is constant: $xy=C$.
A: $xy=C$.

#Q 4.2 21
Q: Find the general solution of $\dfrac{dy}{dx}+\dfrac{2xy}{2y+1}=x$.
T: u4-separable, f-fractions
S: $\dfrac{dy}{dx}=x-\dfrac{2xy}{2y+1}=\dfrac{x(2y+1)-2xy}{2y+1}=\dfrac{x}{2y+1}$.
C: f-fractions
!:
X: Move the fraction across: $\dfrac{dy}{dx}=x-\dfrac{2xy}{2y+1}$.
X: Common denominator: $x=\dfrac{x(2y+1)}{2y+1}=\dfrac{2xy+x}{2y+1}$.
X: $\dfrac{2xy+x-2xy}{2y+1}=\dfrac{x}{2y+1}$.
S: Separate: $(2y+1)\,dy=x\,dx\Rightarrow y^2+y=\dfrac{x^2}2+C$.
C: u4-separable
X: $\displaystyle\int(2y+1)\,dy=y^2+y$ and $\displaystyle\int x\,dx=\frac{x^2}2$.
A: $y^2+y=\frac{x^2}{2}+C$.

#Q 4.2 22
Q: Solve the initial value problem $\dfrac{dy}{dx}-x=xy^2$, $y(0)=1$.
T: u4-separable, u4-solution
S: $\dfrac{dy}{dx}=x(1+y^2)\Rightarrow\dfrac{dy}{1+y^2}=x\,dx$.
C: u4-separable
X: $\dfrac{dy}{dx}=x+xy^2=x(1+y^2)$.
X: Divide by $1+y^2$ and multiply by $dx$.
S: $\tan^{-1}y=\dfrac{x^2}2+C$.
X: $\displaystyle\int\frac{dy}{1+y^2}=\tan^{-1}y$ and $\displaystyle\int x\,dx=\frac{x^2}2$.
S: $y(0)=1$: $\tan^{-1}1=\dfrac\pi4=C$.
C: u4-solution
X: Put $x=0$, $y=1$: $\tan^{-1}1=0+C$.
X: $\tan\dfrac\pi4=1$, so $C=\dfrac\pi4$.
A: $\tan^{-1}y=\frac{x^2}{2}+\frac{\pi}{4}$, i.e. $y=\tan\left(\frac{x^2}2+\frac\pi4\right)$.

#Q 4.2 23
Q: Solve the initial value problem $\dfrac{ds}{dt}+2st=0$, $s=4e$ when $t=0$.
T: u4-separable, u4-solution
S: $\dfrac{ds}{s}=-2t\,dt\Rightarrow\ln s=-t^2+C\Rightarrow s=Ae^{-t^2}$.
C: u4-separable
X: $\dfrac{ds}{dt}=-2st$; divide by $s$: $\dfrac{ds}s=-2t\,dt$.
X: $\ln s=-t^2+C$.
X: $s=e^{-t^2+C}=e^C\cdot e^{-t^2}$; call $e^C=A$.
S: $s(0)=A=4e$, so $s=4e\cdot e^{-t^2}$.
C: u4-solution
X: $t=0$: $s=Ae^0=A=4e$.
X: $4e\cdot e^{-t^2}=4e^{1-t^2}$.
A: $s=4e^{1-t^2}$.

#Q 4.2 24
Q: Solve the initial value problem $(y+\sqrt{x^2+y^2})\,dx-x\,dy=0$, $y=0$ when $x=1$.
N: The printed version has $dy$ in both terms and the condition $y=0$ at $x=0$, which cannot fix the constant. This is the intended problem (it matches the book's answer).
T: u4-homogeneous, u4-solution, u3-special-forms
S: $\dfrac{dy}{dx}=\dfrac{y+\sqrt{x^2+y^2}}{x}=v+\sqrt{1+v^2}$ (for $x>0$).
C: u4-homogeneous
X: $x\,dy=(y+\sqrt{x^2+y^2})\,dx\Rightarrow\dfrac{dy}{dx}=\dfrac yx+\dfrac{\sqrt{x^2+y^2}}x$.
X: For $x>0$: $\dfrac{\sqrt{x^2+y^2}}{x}=\sqrt{\dfrac{x^2+y^2}{x^2}}=\sqrt{1+v^2}$.
S: $v+xv'=v+\sqrt{1+v^2}\Rightarrow\dfrac{dv}{\sqrt{1+v^2}}=\dfrac{dx}x$.
X: $v+xv'=v+\sqrt{1+v^2}\Rightarrow xv'=\sqrt{1+v^2}$.
X: Separate: divide by $\sqrt{1+v^2}$ and by $x$.
S: $\ln\left(v+\sqrt{1+v^2}\right)=\ln x+\ln C\Rightarrow v+\sqrt{1+v^2}=Cx$.
C: u3-special-forms
X: Standard form: $\displaystyle\int\frac{dv}{\sqrt{1+v^2}}=\ln\left(v+\sqrt{1+v^2}\right)$.
X: Right side: $\ln x+\ln C=\ln Cx$.
S: Multiply by $x$: $y+\sqrt{x^2+y^2}=Cx^2$. At $(1,0)$: $0+1=C$.
C: u4-solution
X: $v=\dfrac yx$ and $\sqrt{1+v^2}=\dfrac{\sqrt{x^2+y^2}}x$; multiply by $x$.
X: $x=1$, $y=0$: $0+\sqrt{1+0}=C(1)^2\Rightarrow C=1$.
A: $y+\sqrt{x^2+y^2}=x^2$.

#Q 4.2 25
Q: Solve the initial value problem $\dfrac{dy}{dx}=\dfrac{x+y}{x}$, $y(1)=1$.
T: u4-homogeneous, u4-solution
S: $\dfrac{dy}{dx}=1+v$, so $v+xv'=1+v\Rightarrow xv'=1\Rightarrow dv=\dfrac{dx}x$.
C: u4-homogeneous
X: $\dfrac{x+y}x=1+\dfrac yx=1+v$.
X: $v+xv'=1+v\Rightarrow xv'=1\Rightarrow dv=\dfrac{dx}x$.
S: $v=\ln|x|+C\Rightarrow y=x\ln|x|+Cx$.
X: $v=\ln|x|+C$; multiply by $x$: $y=x\ln|x|+Cx$.
S: $y(1)=1$: $1=0+C\Rightarrow C=1$.
C: u4-solution
X: $\ln1=0$, so $y(1)=0+C=C$; given $y(1)=1$.
A: $y=x\ln|x|+x$.

#Q 4.3 1
Q: A particle moves with acceleration $a=2t-7$. Find (i) $v$ in terms of $t$ if $v=10$ m/s when $t=0$; (ii) the distance $s$ in terms of $t$ if $s=0$ when $t=0$.
T: u4-motion-de, u3-motion
S: (i) $\dfrac{dv}{dt}=2t-7\Rightarrow v=t^2-7t+C$; $v(0)=10\Rightarrow C=10$.
C: u4-motion-de
X: $v=\displaystyle\int(2t-7)\,dt=t^2-7t+C$.
X: $v(0)=0-0+C=10$.
S: (ii) $\dfrac{ds}{dt}=t^2-7t+10\Rightarrow s=\dfrac{t^3}3-\dfrac{7t^2}2+10t+D$; $s(0)=0\Rightarrow D=0$.
X: $s=\displaystyle\int(t^2-7t+10)\,dt=\frac{t^3}3-\frac{7t^2}2+10t+D$.
X: $s(0)=D=0$.
A: $v=t^2-7t+10$; $s=\frac{t^3}{3}-\frac{7t^2}{2}+10t$.

#Q 4.3 2
Q: A culture initially has 1000 bacteria and 900 after five hours. Use a differential equation to find the number of bacteria 7 hours from the start.
T: u4-growth-decay
S: Model $\dfrac{dN}{dt}=kN\Rightarrow N=1000e^{kt}$.
C: u4-growth-decay
X: Growth rate proportional to size: $\dfrac{dN}{dt}=kN$.
X: Separate: $\dfrac{dN}N=k\,dt\Rightarrow\ln N=kt+c\Rightarrow N=Ae^{kt}$; $N(0)=A=1000$.
S: $900=1000e^{5k}\Rightarrow e^{5k}=0.9\Rightarrow k=\dfrac{\ln0.9}{5}\approx-0.02107$.
X: $t=5$: $1000e^{5k}=900\Rightarrow e^{5k}=0.9$.
X: $5k=\ln0.9\approx-0.10536\Rightarrow k\approx-0.02107$ (negative: the culture is shrinking).
S: $N(7)=1000e^{7k}=1000(0.9)^{7/5}\approx862.9$.
X: $e^{7k}=\left(e^{5k}\right)^{7/5}=0.9^{1.4}$.
X: $0.9^{1.4}=e^{1.4\ln0.9}\approx e^{-0.1475}\approx0.8629$.
X: $1000\times0.8629\approx862.9$.
A: About $863$ bacteria.

#Q 4.3 3
Q: The number of bacteria is now 1000; three hours ago it was 750. How many were there five hours ago?
T: u4-growth-decay
S: Take $t=0$ as now: $N=1000e^{kt}$, and "three hours ago" is $t=-3$.
C: u4-growth-decay
X: $N(0)=1000$, so $N=1000e^{kt}$; past times are negative $t$.
S: $750=1000e^{-3k}\Rightarrow e^{-3k}=0.75\Rightarrow k=-\dfrac{\ln0.75}{3}\approx0.0959$.
X: $1000e^{-3k}=750\Rightarrow e^{-3k}=0.75$.
X: $-3k=\ln0.75\approx-0.2877\Rightarrow k\approx0.0959$.
S: Five hours ago ($t=-5$): $N=1000e^{-5k}=1000(0.75)^{5/3}\approx619.1$.
X: $e^{-5k}=\left(e^{-3k}\right)^{5/3}=0.75^{5/3}$.
X: $0.75^{5/3}=e^{\frac53\ln0.75}\approx e^{-0.4795}\approx0.6191$.
X: $1000\times0.6191\approx619.1$.
A: About $619$ bacteria.

#Q 4.3 4
Q: A radioactive isotope has a half-life of 12 hours and an initial mass of 160 g. Find (a) the decay constant, (b) the mass after 36 hours, (c) when only 10 g remain.
T: u4-half-life, u4-growth-decay
S: (a) $m=160e^{-kt}$ and $e^{-12k}=\tfrac12\Rightarrow k=\dfrac{\ln2}{12}\approx0.05776$ per hour.
C: u4-half-life
X: Half-life 12 h: after $t=12$ the mass is $\tfrac12\cdot160=80$.
X: $160e^{-12k}=80\Rightarrow e^{-12k}=\tfrac12\Rightarrow-12k=\ln\tfrac12=-\ln2$.
X: $k=\dfrac{\ln2}{12}=\dfrac{0.6931}{12}\approx0.05776$.
S: (b) $36$ h is three half-lives: $m=160\left(\tfrac12\right)^3=20$ g.
X: $\dfrac{36}{12}=3$ half-lives.
X: $160\to80\to40\to20$.
S: (c) $160\left(\tfrac12\right)^{t/12}=10\Rightarrow\left(\tfrac12\right)^{t/12}=\tfrac1{16}=\left(\tfrac12\right)^4\Rightarrow t=48$ hours.
X: $e^{-kt}=\left(e^{-12k}\right)^{t/12}=\left(\tfrac12\right)^{t/12}$.
X: $\dfrac{10}{160}=\dfrac1{16}=\left(\tfrac12\right)^4$.
X: $\dfrac t{12}=4\Rightarrow t=48$.
A: (a) $k=\frac{\ln2}{12}\approx0.0578$ (b) $20$ g (c) $48$ hours.
`);

M12.addMCQs(4, String.raw`
#M
c: u4-de-basics
Q: The order of $\left(\dfrac{d^3y}{dx^3}\right)^2+y=x$ is
O: 1
O: 2
O*: 3
O: 6
E: The highest derivative is the third derivative.

#M
c: u4-de-basics
Q: The degree of $\left(\dfrac{d^3y}{dx^3}\right)^2+y=x$ is
O: 1
O*: 2
O: 3
O: not defined
E: The highest-order derivative is raised to the power 2.

#M
c: u4-de-basics
Q: The degree of $e^{y''}+y=0$ is
O: 1
O: 2
O: 0
O*: not defined
E: A derivative inside the exponential makes the equation non-polynomial in the derivatives.

#M
c: u4-separable
Q: The general solution of $\dfrac{dy}{dx}=\dfrac{y}{x}$ is
O*: $y=Cx$
O: $y=x+C$
O: $xy=C$
O: $y=Ce^x$
E: $\frac{dy}y=\frac{dx}x\Rightarrow\ln|y|=\ln|x|+\ln|C|$.

#M
c: u4-separable
Q: The general solution of $\dfrac{dy}{dx}=e^{x+y}$ is
O*: $e^x+e^{-y}=C$
O: $e^{x+y}=C$
O: $e^y=e^x+C$
O: $y=x+C$
E: $e^{-y}\,dy=e^x\,dx\Rightarrow-e^{-y}=e^x-C$.

#M
c: u4-homogeneous
Q: To solve a homogeneous equation we substitute
O: $y=x+v$
O*: $y=vx$
O: $y=\frac vx$
O: $x=y^2$
E: Then $\frac{dy}{dx}=v+x\frac{dv}{dx}$.

#M
c: u4-homogeneous
Q: If $y=vx$, then $\dfrac{dy}{dx}=$
O: $v$
O: $x\dfrac{dv}{dx}$
O*: $v+x\dfrac{dv}{dx}$
O: $v\dfrac{dv}{dx}$
E: Product rule on $vx$.

#M
c: u4-growth-decay
Q: The solution of $\dfrac{dN}{dt}=kN$ with $N(0)=N_0$ is
O: $N=N_0+kt$
O*: $N=N_0e^{kt}$
O: $N=N_0e^{-t}$
O: $N=kN_0t$
E: Separate and integrate: $\ln N=kt+c$.

#M
c: u4-half-life
Q: After three half-lives, the fraction of a radioactive sample remaining is
O: $\frac13$
O: $\frac16$
O*: $\frac18$
O: $\frac19$
E: $\left(\frac12\right)^3=\frac18$.

#M
c: u4-solution
Q: An initial condition is used to
O: find the order
O*: find the constant in the general solution
O: check the degree
O: separate the variables
E: Substituting the given point fixes the arbitrary constant.
`);
