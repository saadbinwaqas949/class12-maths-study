/* Formula sheet: every formula the included exercises use, grouped by exercise, with tips
 * and common mistakes. Only the 2026–27 syllabus (removed questions and topics are left out).
 *
 *   #F <exercise> <title>
 *   F: formula (several allowed)    N: what the letters mean / when it holds
 *   T: tip (several)                !: common mistake (several)
 *   c: concept ids (lesson links; "Used in" lists the exercise's questions that use them)
 */

/* ======================= Unit 1 ======================= */
M12.addFormulas(1, String.raw`
#F 1.1 Quadratic in factored form
F: $$y=a(x-h)(x-k)$$
N: Roots (where the graph cuts the $x$-axis): $x=h$ and $x=k$. Axis of symmetry: $x=\dfrac{h+k}{2}$. $y$-intercept: $y=ahk$.
T: $a>0$: the parabola opens upward and the vertex is its lowest point. $a<0$: it opens downward.
T: Vertex: put $x=\frac{h+k}2$ back into the equation to get its $y$-coordinate.
T: Not factored yet? Factorise first, e.g. $2x^2+x-3=(2x+3)(x-1)$, so the roots are $-\frac32$ and $1$.
!: In $(2x-1)(2x+1)$ the roots are $x=\pm\frac12$, not $\pm1$: set each factor equal to zero and solve.
c: u1-quad-factored, u1-parabola-features

#F 1.1 Repeated root: the graph touches the axis
F: $$y=a(x-h)^2$$
N: Only one root, $x=h$. The vertex is $(h,0)$, on the $x$-axis.
T: "Touches the $x$-axis at $x=h$" means a squared factor $(x-h)^2$; "cuts the $x$-axis at $x=h$" means a single factor $(x-h)$.
c: u1-quad-factored, u1-quad-from-graph

#F 1.1 Finding a quadratic from its graph
F: $$y=a(x-h)(x-k)$$
F: Then substitute one more known point to find $a$.
T: Write the roots as factors, substitute a known point (often the $y$-intercept or the vertex), solve for $a$, then expand if asked.
T: Check: the $x$-coordinate of the vertex is the midpoint of the two roots.
c: u1-quad-from-graph

#F 1.2 The exponential function
F: $$f(x)=a^x\qquad(a>0,\ a\neq1)$$
N: Domain $\R$; range $(0,\infty)$; $y$-intercept $(0,1)$ because $a^0=1$; no $x$-intercept; one-to-one.
T: For a sketch, tabulate a few points, e.g. for $3^x$: $x=-1,0,1,2$ give $\frac13,1,3,9$.
T: $a^x$ is never zero or negative, which is why the range is $(0,\infty)$.
c: u1-exponential

#F 1.2 Hyperbolic functions
F: $$\sinh x=\frac{e^x-e^{-x}}{2},\qquad \cosh x=\frac{e^x+e^{-x}}{2}$$
F: $$\tanh x=\frac{\sinh x}{\cosh x},\quad \coth x=\frac{\cosh x}{\sinh x},\quad \sech x=\frac1{\cosh x},\quad \csch x=\frac1{\sinh x}$$
T: They are built from $\sinh$ and $\cosh$ exactly as the trig ratios are built from $\sin$ and $\cos$.
T: Useful: $\cosh x+\sinh x=e^x$ and $\cosh x-\sinh x=e^{-x}$.
T: $\cosh(-x)=\cosh x$ (even) and $\sinh(-x)=-\sinh x$ (odd).
c: u1-hyperbolic

#F 1.2 Hyperbolic identities
F: $$\cosh^2x-\sinh^2x=1$$
F: $$1-\tanh^2x=\sech^2x,\qquad \coth^2x-1=\csch^2x$$
F: $$\sinh2x=2\sinh x\cosh x,\qquad \cosh2x=\cosh^2x+\sinh^2x$$
T: Divide the master identity by $\cosh^2x$ to get the $\tanh$ identity, and by $\sinh^2x$ to get the $\coth$ one.
T: To prove from the definitions: replace each function by its $e^x$ form, expand, simplify. Remember $(e^x\pm e^{-x})^2=e^{2x}\pm2+e^{-2x}$.
!: The signs differ from trigonometry: $\cosh^2x-\sinh^2x=1$ has a minus, while $\cos^2x+\sin^2x=1$ has a plus.
c: u1-hyp-identities

#F 1.2 Inverse hyperbolic functions as logarithms
F: $$\sinh^{-1}x=\ln\big(x+\sqrt{x^2+1}\big),\qquad \cosh^{-1}x=\ln\big(x+\sqrt{x^2-1}\big)\ \ (x\ge1)$$
F: $$\tanh^{-1}x=\frac12\ln\frac{1+x}{1-x}\ \ (|x|<1),\qquad \coth^{-1}x=\frac12\ln\frac{x+1}{x-1}\ \ (|x|>1)$$
F: $$\sech^{-1}x=\ln\frac{1+\sqrt{1-x^2}}{x}\ \ (0<x\le1),\qquad \csch^{-1}x=\ln\Big(\frac1x+\sqrt{\frac1{x^2}+1}\Big)\ \ (x\neq0)$$
T: Method for every proof: let $y=\tanh^{-1}x$ (say), so $x=\tanh y$; write it with $e^y$; solve for $e^y$ or $e^{2y}$; take $\ln$.
T: If a quadratic in $e^y$ gives two roots, keep the positive one, because $e^y>0$.
c: u1-inv-hyperbolic

#F 1.3 Inverse functions and their graphs
F: $$y=f^{-1}(x)\iff x=f(y)$$
N: Domain of $f^{-1}$ = range of $f$; range of $f^{-1}$ = domain of $f$.
T: The graph of $f^{-1}$ is the mirror image of the graph of $f$ in the line $y=x$: swap the coordinates of every point.
T: Horizontal line test: $f$ has an inverse only if every horizontal line meets its graph at most once.
c: f-inverse-fn, u1-inverse-graph

#F 1.3 The inverse sine function
F: $$y=\sin^{-1}x:\quad\text{domain }[-1,1],\qquad\text{range }\Big[-\frac\pi2,\frac\pi2\Big]$$
T: Its inverse is $\sin x$ restricted to $\left[-\frac\pi2,\frac\pi2\right]$: the domain and range swap over.
T: Key points for a sketch: $\left(-1,-\frac\pi2\right)$, $(0,0)$, $\left(1,\frac\pi2\right)$.
c: u9-inverse-trig, u9-principal-value

#F 1.3 Shifting a graph
F: $$y=f(x-h)+k$$
N: Moves the graph $h$ units right (left if $h<0$) and $k$ units up (down if $k<0$).
!: $f(x-3)$ moves the graph 3 units **right**, not left: inside the bracket the sign is opposite to the direction.
c: u1-shift

#F 1.3 Stretching, compressing and reflecting
F: $$y=a\,f(x)\qquad\qquad y=f(bx)$$
N: $a\,f(x)$: vertical stretch by $a$ (compression if $0<a<1$). $f(bx)$: horizontal compression by $b$ (stretch if $0<b<1$). $-f(x)$ reflects in the $x$-axis, $f(-x)$ in the $y$-axis.
T: Changes **inside** the bracket act on $x$ (horizontal) and do the opposite of what they look like; changes **outside** act on $y$ (vertical) and do what they look like.
!: "Horizontal compression by a factor of 2" means replace $x$ by $2x$, not by $\frac x2$.
c: u1-scale

#F 1.3 Several transformations in order
F: **Horizontal** change: replace every $x$ in the current formula.
**Vertical** change: act on the whole formula.
T: Apply the steps one at a time, in the order given, each to the *current* formula.
T: Example: $\sqrt x$, shift 2 right $\to\sqrt{x-2}$, then compress horizontally by 3 ($x\to3x$) $\to\sqrt{3x-2}$.
!: Order matters: compressing first and then shifting gives $\sqrt{3(x-2)}$, a different graph.
c: u1-transform-sequence

#F 1.3 The modulus function
F: $$|x|=\begin{cases}x,&x\ge0\\-x,&x<0\end{cases}$$
T: A V shape with its corner at the origin. $y=|x-h|+k$ has its corner at $(h,k)$.
T: For a transformed modulus graph, find the corner (where the inside is zero) and the intercepts, then join with straight lines.
c: u1-modulus, f-abs

#F 1.4 Laws of indices
F: $$a^ma^n=a^{m+n},\quad \frac{a^m}{a^n}=a^{m-n},\quad (a^m)^n=a^{mn},\quad a^0=1,\quad a^{-n}=\frac1{a^n}$$
T: Write every term as a power of the same base: $9^x=(3^2)^x=(3^x)^2$, $3^{x+1}=3\cdot3^x$, $2^{1-x}=\dfrac2{2^x}$.
c: f-indices

#F 1.4 Laws of logarithms
F: $$\log_a(xy)=\log_ax+\log_ay,\qquad \log_a\frac xy=\log_ax-\log_ay,\qquad \log_ax^n=n\log_ax$$
F: $$\log_ax=y\iff a^y=x,\qquad \log_aa=1,\qquad \log_a1=0,\qquad \log_ax=\frac{\ln x}{\ln a}$$
T: The last formula (change of base) is how you work out $\log_2$ or $\log_{1/3}$ on a calculator.
!: $\log(x+y)$ is **not** $\log x+\log y$. Only a product splits into a sum.
c: f-logs

#F 1.4 Exponential equations
F: $$a^p=a^q\iff p=q,\qquad a^x=b\iff x=\frac{\ln b}{\ln a}$$
T: Same base on both sides: compare the powers.
T: Mixed terms such as $3^{x+1}$ and $9^x$: put $u=3^x$ (so $9^x=u^2$ and $3^{x+1}=3u$) and solve the quadratic in $u$.
!: $u=a^x$ is always positive: reject any negative or zero value of $u$.
c: u1-exp-eq

#F 1.4 Logarithmic equations
F: $$\log_aP=\log_aQ\iff P=Q\qquad(P>0,\ Q>0)$$
T: First write the domain conditions (every log argument $>0$), then solve, then reject any root outside the domain.
c: u1-log-eq

#F 1.4 Exponential and logarithmic inequalities
F: $$a>1:\quad a^p<a^q\iff p<q,\qquad \log_aP<\log_aQ\iff P<Q$$
F: $0<a<1$: the inequality sign **reverses** when you remove the base.
T: Final answer = (solution of the inequality) $\cap$ (domain of the logs).
T: Example: $\log_2(x-1)\ge\log_2(5-x)$ gives $x\ge3$; the domain is $1<x<5$; so $3\le x<5$.
!: With a base like $\frac13$, forgetting to reverse the sign is the most common mistake.
c: u1-exp-log-ineq

#F 1.4 Quadratic formula and sign charts
F: $$ax^2+bx+c=0\ \Rightarrow\ x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$
F: $$(x-p)(x-q)<0\iff p<x<q,\qquad (x-p)(x-q)>0\iff x<p\ \text{or}\ x>q\qquad(p<q)$$
T: Between the roots a quadratic with positive $x^2$ term is negative; outside the roots it is positive.
!: Multiplying or dividing an inequality by a negative number reverses the sign.
c: f-quadratic-formula, f-inequalities

#F 1.5 Exponential growth and decay
F: $$N=N_0e^{kt}$$
F: $$t=\frac1k\ln\frac{N}{N_0},\qquad k=\frac1t\ln\frac{N}{N_0}$$
N: $N_0$ = amount at $t=0$; $k>0$ for growth, $k<0$ for decay.
T: "Doubles": $N=2N_0$, so $t=\dfrac{\ln2}{k}$. "Halves": $N=\frac12N_0$.
T: Divide by $N_0$ first, then take $\ln$ of both sides: $\ln e^{kt}=kt$.
!: Use $\ln$ (base $e$), not $\log_{10}$, to undo $e^{kt}$.
c: u1-growth-decay

#F 1.5 Sound level in decibels
F: $$L=10\log\frac{I}{I_0}\ \text{dB},\qquad I=I_0\cdot10^{L/10}$$
N: $I$ = intensity in W/m$^2$; reference intensity $I_0=10^{-12}$ W/m$^2$. Here $\log$ is base 10.
T: Every extra 10 dB means 10 times the intensity.
c: u1-decibel

#F 1.5 Compound interest (compounded annually)
F: $$A=P(1+r)^t,\qquad t=\frac{\ln(A/P)}{\ln(1+r)}$$
N: $P$ = principal, $r$ = yearly rate as a decimal, $t$ = years, $A$ = final amount.
T: Write the rate as a decimal: $6\%\to0.06$. Interest earned $=A-P$.
c: u1-compound-interest
`);

/* ======================= Unit 2 ======================= */
M12.addFormulas(2, String.raw`
#F 2.1 Power, sum, product and quotient rules
F: $$\frac{d}{dx}x^n=nx^{n-1},\qquad (u\pm v)'=u'\pm v',\qquad (cu)'=cu'$$
F: $$(uv)'=u'v+uv',\qquad \Big(\frac uv\Big)'=\frac{u'v-uv'}{v^2}$$
T: Handy cases: $\dfrac{d}{dx}\sqrt x=\dfrac1{2\sqrt x}$ and $\dfrac{d}{dx}\dfrac1x=-\dfrac1{x^2}$.
!: In the quotient rule the order matters: derivative of the **top** first ($u'v-uv'$).
c: u2-basic-rules

#F 2.1 Derivatives of trigonometric functions
F: $$\frac{d}{dx}\sin x=\cos x,\qquad \frac{d}{dx}\cos x=-\sin x,\qquad \frac{d}{dx}\tan x=\sec^2x$$
F: $$\frac{d}{dx}\cot x=-\csc^2x,\qquad \frac{d}{dx}\sec x=\sec x\tan x,\qquad \frac{d}{dx}\csc x=-\csc x\cot x$$
T: Every "co" function ($\cos,\cot,\csc$) has a minus sign in its derivative.
T: To derive the formulas for $\sec,\csc,\cot$, write them as $\frac1{\cos x}$, $\frac1{\sin x}$, $\frac{\cos x}{\sin x}$ and use the quotient rule.
!: Calculus always uses radians.
c: u2-trig-derivs

#F 2.1 The chain rule
F: $$\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx},\qquad \frac{d}{dx}f\big(g(x)\big)=f'\big(g(x)\big)\,g'(x)$$
T: Outside first (keep the inside as it is), then multiply by the derivative of the inside. Repeat for each layer.
T: Examples: $\dfrac{d}{dx}\sin(x^2)=2x\cos(x^2)$; $\dfrac{d}{dx}\tan^2x=2\tan x\sec^2x$.
!: Do not forget the inside derivative: $\dfrac{d}{dx}\cos\sqrt x=-\sin\sqrt x\cdot\dfrac1{2\sqrt x}$.
c: u2-chain-rule

#F 2.1 Parametric differentiation
F: $$\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$$
T: Differentiate $x$ and $y$ separately with respect to $t$, then divide.
T: If the answer is wanted "in terms of $x$ and $y$", replace the $t$-expressions using the given equations.
c: u2-parametric

#F 2.1 Implicit differentiation
F: $$\frac{d}{dx}\big(y^n\big)=ny^{n-1}\frac{dy}{dx},\qquad \frac{d}{dx}(xy)=y+x\frac{dy}{dx}$$
T: Differentiate every term with respect to $x$, treating $y$ as a function of $x$; then collect the $\frac{dy}{dx}$ terms on one side, factor and divide.
c: u2-implicit

#F 2.1 Derivatives of inverse trigonometric functions
F: $$\frac{d}{dx}\sin^{-1}x=\frac1{\sqrt{1-x^2}},\qquad \frac{d}{dx}\tan^{-1}x=\frac1{1+x^2},\qquad \frac{d}{dx}\sec^{-1}x=\frac1{|x|\sqrt{x^2-1}}$$
F: $$\frac{d}{dx}\cos^{-1}x=-\frac1{\sqrt{1-x^2}},\qquad \frac{d}{dx}\cot^{-1}x=-\frac1{1+x^2},\qquad \frac{d}{dx}\csc^{-1}x=-\frac1{|x|\sqrt{x^2-1}}$$
T: With an inside function $u$: $\dfrac{d}{dx}\sin^{-1}u=\dfrac{u'}{\sqrt{1-u^2}}$, $\dfrac{d}{dx}\tan^{-1}u=\dfrac{u'}{1+u^2}$.
!: $(\tan t)^{-1}=\cot t$, which is **not** $\tan^{-1}t$.
c: u2-inv-trig-derivs

#F 2.2 Derivatives of exponential functions
F: $$\frac{d}{dx}e^x=e^x,\qquad \frac{d}{dx}a^x=a^x\ln a,\qquad \frac{d}{dx}e^{u}=e^{u}\,u'$$
T: Example: $\dfrac{d}{dx}e^{1/x}=e^{1/x}\cdot\left(-\dfrac1{x^2}\right)$.
!: $\dfrac{d}{dx}2^x$ is $2^x\ln2$, not $x\,2^{x-1}$ (the power rule needs a constant power).
c: u2-exp-derivs

#F 2.2 Derivatives of logarithmic functions
F: $$\frac{d}{dx}\ln x=\frac1x,\qquad \frac{d}{dx}\log_ax=\frac1{x\ln a},\qquad \frac{d}{dx}\ln u=\frac{u'}{u}$$
T: Simplify with the log laws **before** differentiating: $\ln\sqrt{\dfrac{A}{B}}=\dfrac12\big(\ln A-\ln B\big)$.
c: u2-log-derivs, f-logs

#F 2.2 Logarithmic differentiation
F: $$\ln y=\ln(\cdots)\ \Rightarrow\ \frac1y\frac{dy}{dx}=\frac{d}{dx}\ln(\cdots)$$
F: $$\frac{dy}{dx}=y\cdot\frac{d}{dx}\ln(\cdots)$$
T: Use it for long products and quotients of powers, and for variable powers such as $x^{x^2}$.
!: Remember to multiply back by $y$ at the end.
c: u2-log-diff

#F 2.3 Tangent and normal lines
F: $$\text{tangent: } y-y_1=m(x-x_1),\qquad \text{normal: } y-y_1=-\frac1m(x-x_1),\qquad m=\frac{dy}{dx}\Big|_{(x_1,y_1)}$$
T: Horizontal tangent: $\frac{dy}{dx}=0$. Vertical tangent: the denominator of $\frac{dy}{dx}$ is zero (i.e. $\frac{dx}{dy}=0$); its equation is $x=x_1$.
!: The normal's slope is $-\frac1m$, not $-m$.
c: u2-tangent-normal

#F 2.3 Higher derivatives
F: $$y_2=y''=\frac{d^2y}{dx^2}=\frac{d}{dx}\Big(\frac{dy}{dx}\Big)$$
F: $$\text{parametric: }\ \frac{d^2y}{dx^2}=\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt}$$
T: Implicit curves: differentiate $y'$ again (it contains $y$), then substitute the expression for $y'$.
T: "Show that $y''+\dots=0$": find $y'$ and $y''$, substitute, simplify to $0$.
!: For parametric curves $\dfrac{d^2y}{dx^2}$ is **not** $\dfrac{d^2y/dt^2}{d^2x/dt^2}$.
c: u2-higher

#F 2.4 Increasing and decreasing functions
F: $$f'(x)>0\ \text{on an interval}\ \Rightarrow\ f\ \text{increases there};\qquad f'(x)<0\ \Rightarrow\ f\ \text{decreases}$$
T: Find where $f'(x)=0$ (or is undefined), split the interval at those points, and test the sign of $f'$ in each part.
c: u2-inc-dec

#F 2.4 Critical points and extreme values
F: $$\text{critical point } c:\quad f'(c)=0\ \text{or}\ f'(c)\ \text{undefined}$$
F: $$f'\ \text{changes } +\to-:\ \text{local max};\qquad f'\ \text{changes } -\to+:\ \text{local min}$$
c: u2-critical, u2-inc-dec

#F 2.4 Second derivative test
F: $$f'(c)=0:\qquad f''(c)<0\ \Rightarrow\ \text{local max},\qquad f''(c)>0\ \Rightarrow\ \text{local min}$$
T: If $f''(c)=0$ the test says nothing: use the sign change of $f'$ instead.
T: Give the extreme **value** $f(c)$ as well as where it occurs.
c: u2-second-test

#F 2.4 Absolute extrema on a closed interval
F: On $[a,b]$ the absolute max and min are the largest and smallest of
$$f(a),\ f(b),\ f(c_1),\ f(c_2),\dots$$
N: $c_1,c_2,\dots$ are the critical points inside $(a,b)$.
!: Do not forget the end points: the global maximum or minimum can be there.
c: u2-extrema-interval

#F 2.5 Linearization
F: $$f(x)\approx L(x)=f(a)+f'(a)(x-a)\qquad(x\text{ near }a)$$
T: Choose $a$ close to $x$ where $f(a)$ and $f'(a)$ are easy, e.g. $\sin29^\circ$: use $a=30^\circ$.
T: Near $0$: $\sin x\approx x$, $\cos x\approx1$.
!: Convert degrees to radians before using $f'(a)$: $1^\circ=\frac{\pi}{180}$.
c: u2-linearization, f-radians

#F 2.6 Differentials
F: $$dy=f'(x)\,dx,\qquad \Delta y=f(x+dx)-f(x)\approx dy,\qquad f(x+dx)\approx f(x)+f'(x)\,dx$$
T: To approximate a root such as $\sqrt[5]{33}$: take $f(x)=x^{1/5}$, $x=32$ (a perfect power) and $dx=1$.
c: u2-differentials

#F 2.6 Errors in measurement
F: $$\text{absolute error}\approx dy,\qquad \text{relative error}=\frac{dy}{y},\qquad \text{percentage error}=\frac{dy}{y}\times100\%$$
F: $$\text{cube: } V=x^3,\quad dV=3x^2\,dx$$
T: The maximum error in a measurement is used as $dx$.
c: u2-errors

#F 2.7 Optimization
F: $$Q=Q(x)\ \text{(one variable)},\qquad Q'(x)=0,\qquad Q''(x)<0\ \text{max},\ \ Q''(x)>0\ \text{min}$$
T: Steps: name the variables; write the quantity to optimise; use the constraint to reduce it to one variable; differentiate; check with $Q''$; answer the question in words with units.
T: Reject values that make no physical sense (negative lengths, a cut bigger than the sheet).
c: u2-optimization, u2-second-test

#F 2.7 Shapes used in optimization
F: Open box from an $l\times w$ sheet, squares of side $x$ cut from the corners:
$$V=x(l-2x)(w-2x)$$
F: $$\text{cylinder: } V=\pi r^2h,\qquad \text{closed surface } S=2\pi r^2+2\pi rh$$
F: $$\text{Heron: } A=\sqrt{s(s-a)(s-b)(s-c)},\qquad s=\frac{a+b+c}2$$
T: To maximise an area under a square root, maximise $A^2$ instead: it peaks at the same place.
T: $1$ litre $=1\ \text{dm}^3=1000\ \text{cm}^3$.
c: u2-optimization
`);

/* ======================= Unit 3 ======================= */
M12.addFormulas(3, String.raw`
#F 3.1 Antiderivative
F: $$\int f(x)\,dx=F(x)+c\iff F'(x)=f(x)$$
T: Check every answer by differentiating it: you must get back the integrand.
!: Always add $+c$ to an indefinite integral.
c: u3-antiderivative

#F 3.1 Standard integrals
F: $$\int x^n\,dx=\frac{x^{n+1}}{n+1}\ (n\neq-1),\qquad \int\frac{dx}{x}=\ln|x|,\qquad \int e^x\,dx=e^x,\qquad \int a^x\,dx=\frac{a^x}{\ln a}$$
F: $$\int\cos x\,dx=\sin x,\qquad \int\sin x\,dx=-\cos x,\qquad \int\sec^2x\,dx=\tan x,\qquad \int\csc^2x\,dx=-\cot x$$
F: $$\int\sec x\tan x\,dx=\sec x,\qquad \int\csc x\cot x\,dx=-\csc x$$
F: $$\int\csc x\,dx=\ln|\csc x-\cot x|,\qquad \int\sec x\,dx=\ln|\sec x+\tan x|$$
T: Every derivative formula read backwards is an integral formula.
T: Split fractions and expand brackets first: $\dfrac{\sqrt x(x+2)}{x}=x^{1/2}+2x^{-1/2}$.
c: u3-standard-integrals

#F 3.1 Rules of integration
F: $$\int[f(x)]^nf'(x)\,dx=\frac{[f(x)]^{n+1}}{n+1}+c,\qquad \int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+c$$
F: $$\int f(ax+b)\,dx=\frac1a\,F(ax+b)+c$$
T: Look for "a function and its derivative" in the integrand: that is the first two rules.
T: Example: $\displaystyle\int\cos7x\,dx=\frac17\sin7x+c$.
c: u3-integral-rules

#F 3.1 Trigonometric identities for integration
F: $$\sin^2x=\frac{1-\cos2x}2,\qquad \cos^2x=\frac{1+\cos2x}2,\qquad \tan^2x=\sec^2x-1,\qquad \cot^2x=\csc^2x-1$$
F: $$1+\cos x=2\cos^2\frac x2,\qquad 1-\cos x=2\sin^2\frac x2,\qquad 1-\cos2x=2\sin^2x$$
F: $$2\sin A\cos B=\sin(A+B)+\sin(A-B)$$
T: Powers and products of trig functions cannot be integrated directly: rewrite them as sums first.
T: Differences of cubes and squares can cancel: $\cos^3x-\sin^3x=(\cos x-\sin x)(1+\sin x\cos x)$, $\cos2x=(\cos x-\sin x)(\cos x+\sin x)$.
c: u3-trig-integrals, f-sum-product, f-compound

#F 3.1 Rationalising before integrating
F: $$\frac{1}{\sqrt{a}+\sqrt{b}}=\frac{\sqrt a-\sqrt b}{a-b}$$
T: Multiply top and bottom by the conjugate, then integrate the powers separately.
c: f-surds

#F 3.2 Integration by substitution
F: $$\int f\big(g(x)\big)\,g'(x)\,dx=\int f(u)\,du,\qquad u=g(x),\ du=g'(x)\,dx$$
T: Choose $u$ to be the "inside" whose derivative also appears (up to a constant) in the integrand.
T: Replace **every** $x$ and $dx$ by $u$ and $du$, integrate, then substitute back.
c: u3-substitution

#F 3.2 Integrals of $\tan x$ and $\cot x$
F: $$\int\tan x\,dx=\ln|\sec x|+c,\qquad \int\cot x\,dx=\ln|\sin x|+c$$
T: Both come from $\displaystyle\int\frac{f'}{f}\,dx=\ln|f|$: $\tan x=\dfrac{\sin x}{\cos x}$, $\cot x=\dfrac{\cos x}{\sin x}$.
c: u3-integral-rules, u3-substitution

#F 3.2 Standard forms with $a^2\pm x^2$
F: $$\int\frac{dx}{a^2+x^2}=\frac1a\tan^{-1}\frac xa,\qquad \int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa,\qquad \int\frac{dx}{x\sqrt{x^2-a^2}}=\frac1a\sec^{-1}\frac xa$$
F: $$\int\frac{dx}{a^2-x^2}=\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|,\qquad \int\frac{dx}{x^2-a^2}=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|$$
T: Often you substitute first to reach one of these, e.g. $u=e^x$ turns $\dfrac{e^x}{9-e^{2x}}$ into $\dfrac{1}{9-u^2}$.
!: Make the coefficient of $x^2$ equal to 1 first: $\sqrt{3x^2-12}=\sqrt3\sqrt{x^2-4}$.
c: u3-special-forms

#F 3.2 Trigonometric substitution
F: $$\sqrt{a^2-x^2}:\ x=a\sin\theta,\qquad \sqrt{a^2+x^2}:\ x=a\tan\theta,\qquad \sqrt{x^2-a^2}:\ x=a\sec\theta$$
T: Each choice turns the root into a single trig term using $1-\sin^2\theta=\cos^2\theta$, $1+\tan^2\theta=\sec^2\theta$, $\sec^2\theta-1=\tan^2\theta$.
T: At the end, draw a right triangle to write the answer back in $x$.
c: u3-trig-substitution, f-pythagoras

#F 3.3 Integration by parts
F: $$\int u\,dv=uv-\int v\,du$$
N: $u$ is the factor you differentiate, $dv$ the factor you integrate.
T: Choose $u$ by **LIATE**: Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential (take $u$ from the earliest type present).
T: $\displaystyle\int\ln x\,dx$ and $\displaystyle\int\sin^{-1}x\,dx$: take $dv=dx$ (the other factor is $1$).
!: Keep the minus sign in front of $\displaystyle\int v\,du$; with repeated parts, put brackets round each new integral.
c: u3-by-parts

#F 3.3 The $e^x[f(x)+f'(x)]$ pattern
F: $$\int e^x\big[f(x)+f'(x)\big]\,dx=e^xf(x)+c$$
F: $$\int e^{kx}\big[kf(x)+f'(x)\big]\,dx=e^{kx}f(x)+c$$
T: Spot a function together with its derivative next to $e^x$; the answer is just $e^x$ times that function.
c: u3-ex-pattern

#F 3.3 Repeated (cyclic) integration by parts
F: $$I=\cdots-I\ \Rightarrow\ 2I=\cdots\ \Rightarrow\ I=\tfrac12(\cdots)$$
T: When parts brings back the original integral $I$, stop and solve the equation for $I$; add $+c$ at the end.
c: u3-cyclic-parts

#F 3.4 Partial fractions
F: $$\frac{px+q}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b}$$
F: Repeated factor: $$\frac{\cdots}{(x-a)^3}=\frac{A}{x-a}+\frac{B}{(x-a)^2}+\frac{C}{(x-a)^3}$$
F: Quadratic factor: $$\frac{\cdots}{(x-a)(x^2+k)}=\frac{A}{x-a}+\frac{Bx+C}{x^2+k}$$
T: Find the constants by putting convenient values of $x$ (the roots of the factors), then compare coefficients for the rest.
T: Then integrate: $\displaystyle\int\frac{A}{x-a}\,dx=A\ln|x-a|$, $\displaystyle\int\frac{B}{(x-a)^2}\,dx=-\frac{B}{x-a}$.
c: u3-partial-fractions

#F 3.4 Improper fractions: divide first
F: $$\frac{N(x)}{D(x)}=Q(x)+\frac{R(x)}{D(x)}\qquad(\deg N\ge\deg D)$$
T: If the top's degree is at least the bottom's, do long division before using partial fractions.
T: Factorise the denominator fully first, e.g. $x^2+4x+3=(x+1)(x+3)$.
c: u3-improper-fraction

#F 3.5 The definite integral
F: $$\int_a^bf(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a)$$
T: No $+c$ is needed: it cancels.
T: Trig limits: use the exact values ($\sin\frac\pi2=1$, $\cos\frac\pi4=\frac1{\sqrt2}$, …).
c: u3-definite

#F 3.5 Properties of definite integrals
F: $$\int_a^af\,dx=0,\qquad \int_b^af\,dx=-\int_a^bf\,dx,\qquad \int_a^bf\,dx=\int_a^cf\,dx+\int_c^bf\,dx$$
F: $$\int_a^b\big(\alpha f+\beta g\big)\,dx=\alpha\int_a^bf\,dx+\beta\int_a^bg\,dx$$
T: To simplify a long sum of integrals, first flip any integral with its limits "backwards", then join neighbouring intervals.
c: u3-def-properties

#F 3.5 The reflection property
F: $$\int_a^bf(x)\,dx=\int_a^bf(a+b-x)\,dx,\qquad \int_0^af(x)\,dx=\int_0^af(a-x)\,dx$$
T: Use it when $f(a+b-x)$ looks like $f(x)$ with parts swapped: call the integral $I$, apply the property, add the two forms to get $2I$.
c: u3-king-property

#F 3.5 Even and odd functions
F: $$f\text{ odd }\big(f(-x)=-f(x)\big):\ \int_{-a}^af\,dx=0;\qquad f\text{ even }\big(f(-x)=f(x)\big):\ \int_{-a}^af\,dx=2\int_0^af\,dx$$
T: Test by replacing $x$ with $-x$. Products: odd $\times$ even is odd, odd $\times$ odd is even.
c: u3-even-odd

#F 3.5 Substitution in a definite integral
F: $$\int_a^bf\big(g(x)\big)g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$$
!: Change the limits to $u$-values as well; then you never return to $x$.
c: u3-definite-sub

#F 3.5 Piecewise and absolute-value integrands
F: $$|x-k|=\begin{cases}x-k,&x\ge k\\k-x,&x<k\end{cases}$$
T: Split the interval where the inside of $|\,\cdot\,|$ is zero (or where the formula changes) and integrate each piece with its own formula.
c: u3-abs-integral

#F 3.5 Differentiating an integral
F: $$\frac{d}{dx}\int_a^xf(t)\,dt=f(x),\qquad \frac{d}{dx}\int_{g(x)}^{h(x)}f(t)\,dt=f\big(h(x)\big)h'(x)-f\big(g(x)\big)g'(x)$$
T: No integration is needed: substitute the upper limit, multiply by its derivative, and subtract the same for the lower limit.
c: u3-ftc1

#F 3.6 Area between a curve and the $x$-axis
F: $$A=\int_a^b|f(x)|\,dx$$
T: Find where the curve cuts the axis; integrate each part separately and add the absolute values.
!: Parts below the axis give a negative integral: never let them cancel parts above.
c: u3-area-under, u3-signed-area

#F 3.6 Area between two curves
F: $$A=\int_a^b\big(y_{\text{upper}}-y_{\text{lower}}\big)\,dx$$
N: $a,b$ are the $x$-coordinates of the intersection points.
T: Solve the two equations together to find $a$ and $b$; test one point in between to see which curve is on top.
c: u3-area-between

#F 3.6 Area with respect to $y$
F: $$A=\int_c^d\big(x_{\text{right}}-x_{\text{left}}\big)\,dy$$
T: Use horizontal strips when the curves are easier as $x=g(y)$, e.g. $x=9-y^2$ or $y^2=2x+10$.
c: u3-area-y

#F 3.6 Signed area and total area
F: $$\text{signed area}=\int_a^bf(x)\,dx,\qquad \text{total area}=\int_a^b|f(x)|\,dx$$
T: They are equal only when the curve stays on or above the $x$-axis throughout.
c: u3-signed-area

#F 3.7 Motion by integration
F: $$v(t)=\int a(t)\,dt,\qquad s(t)=\int v(t)\,dt$$
F: $$\text{displacement}=\int_{t_1}^{t_2}v\,dt,\qquad \text{distance}=\int_{t_1}^{t_2}|v|\,dt$$
T: Use the initial values ($v(0)$, $s(0)$) to find the constants.
T: For distance, find when $v=0$ and split the interval there.
c: u3-motion

#F 3.7 Growth proportional to size
F: $$\frac{dN}{dt}=kN\ \Rightarrow\ N=N_0e^{kt}$$
T: Two readings fix $N_0$ and $k$: divide one equation by the other to remove $N_0$.
c: u3-growth-model

#F 3.7 Average value of a function
F: $$f_{\text{av}}=\frac1{b-a}\int_a^bf(x)\,dx$$
T: "Average value equals $k$" gives the equation $\displaystyle\int_a^bf\,dx=k(b-a)$.
c: u3-average-value

#F 3.7 Repeated doses
F: $$C_{\text{total}}(t)=\sum_{\text{doses given}}C_1\big(t-t_i\big)$$
N: $C_1$ is the concentration from one dose; $t_i$ are the times the doses were given (only those with $t_i\le t$).
T: Example: one dose gives $12e^{-0.2t}$; with doses at $0$ and $8$, at time $t\ge8$ the total is $12e^{-0.2t}+12e^{-0.2(t-8)}$.
!: Don't forget the earlier doses: each one is still decaying.
c: u3-dosage
`);

/* ======================= Unit 4 ======================= */
M12.addFormulas(4, String.raw`
#F 4.1 Order and degree
F: $$\text{order}=\text{highest derivative present},\qquad \text{degree}=\text{power of that highest derivative}$$
T: Before reading the degree, clear fractions and roots of derivatives so the equation is a polynomial in the derivatives.
T: Powers of $y$ itself (like $y^2$ or $e^y$) do not affect the degree; only derivatives count.
!: If a derivative sits inside $\sin$, $e^{(\cdot)}$, $\ln$ and so on, the degree is **not defined** (the order still is).
c: u4-de-basics

#F 4.2 Separable equations
F: $$\frac{dy}{dx}=g(x)\,h(y)\ \Longrightarrow\ \int\frac{dy}{h(y)}=\int g(x)\,dx+C$$
T: Get all the $y$'s (with $dy$) on one side and all the $x$'s (with $dx$) on the other, then integrate both sides.
T: One constant $C$ is enough; put it on the $x$ side.
!: Dividing by $h(y)$ loses any solutions where $h(y)=0$ (for example $y=\pm1$ when $h(y)=\sqrt{1-y^2}$).
c: u4-separable

#F 4.2 Integrals that appear often
F: $$\int\frac{dy}{\sqrt{1-y^2}}=\sin^{-1}y,\qquad \int\frac{dy}{1+y^2}=\tan^{-1}y,\qquad \int\frac{f'(y)}{f(y)}\,dy=\ln|f(y)|$$
F: $$\int e^{-y}\,dy=-e^{-y},\qquad \int\sec^2y\,dy=\tan y$$
T: For products like $e^{x-y}$, split first: $e^{x-y}=e^x\cdot e^{-y}$.
c: u3-special-forms, u3-integral-rules, u3-substitution

#F 4.2 Homogeneous equations
F: $$\frac{dy}{dx}=F\Big(\frac yx\Big):\qquad y=vx,\qquad \frac{dy}{dx}=v+x\frac{dv}{dx}$$
T: Test: replace $x\to tx$, $y\to ty$; if $t$ cancels completely, the equation is homogeneous.
T: After substituting, the equation becomes separable in $v$ and $x$. At the end put $v=\frac yx$ back.
c: u4-homogeneous

#F 4.2 Initial value problems
F: General solution (with $C$) $\xrightarrow{\ y(x_0)=y_0\ }$ particular solution.
T: Substitute the given values immediately after integrating to find $C$, then write the solution without $C$.
c: u4-solution

#F 4.3 Motion as a differential equation
F: $$\frac{dv}{dt}=a(t)\ \Rightarrow\ v=\int a\,dt,\qquad \frac{ds}{dt}=v(t)\ \Rightarrow\ s=\int v\,dt$$
T: Use the starting velocity and position to find each constant.
c: u4-motion-de, u3-motion

#F 4.3 Growth and decay
F: $$\frac{dN}{dt}=kN\ \Longrightarrow\ N(t)=N_0e^{kt},\qquad k=\frac1t\ln\frac{N(t)}{N_0}$$
T: Find $k$ from the two given readings, then substitute the new time.
T: "Three hours ago" means $t=-3$ if now is $t=0$; or take the earlier time as $t=0$ and shift.
!: $k<0$ for decay. Keep $k$ exact (as a $\ln$) until the last step to avoid rounding errors.
c: u4-growth-decay

#F 4.3 Half-life
F: $$m(t)=m_0e^{-kt}=m_0\Big(\frac12\Big)^{t/T},\qquad k=\frac{\ln2}{T}$$
N: $T$ = half-life, $k$ = decay constant, $m_0$ = initial mass.
T: After $n$ half-lives, $\left(\frac12\right)^n$ of the mass is left.
c: u4-half-life
`);

/* ======================= Unit 5 ======================= */
M12.addFormulas(5, String.raw`
#F 5.1 Distance, midpoint and slope
F: $$d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\qquad M=\Big(\frac{x_1+x_2}2,\frac{y_1+y_2}2\Big),\qquad m=\frac{y_2-y_1}{x_2-x_1}$$
F: $$\text{parallel: } m_1=m_2,\qquad \text{perpendicular: } m_1m_2=-1$$
T: The slope of $ax+by+c=0$ is $-\dfrac ab$.
c: f-coord, f-line-basic

#F 5.1 Median, altitude and right bisector
F: **Median** from $A$: through $A$ and the midpoint of $BC$.
**Altitude** from $A$: through $A$, slope $-\dfrac1{m_{BC}}$.
**Right bisector** of $BC$: through the midpoint of $BC$, slope $-\dfrac1{m_{BC}}$.
T: Each is then written with the point-slope form $y-y_1=m(x-x_1)$.
T: An altitude and a right bisector to the same side are parallel (same slope); they differ in the point they pass through.
!: If a side is vertical, the altitude to it is horizontal ($y=$ constant), and vice versa.
c: u5-triangle-lines

#F 5.1 Forms of a straight line
F: $$\text{slope-intercept: } y=mx+c,\qquad \text{point-slope: } y-y_1=m(x-x_1)$$
F: $$\text{two-point: } \frac{y-y_1}{y_2-y_1}=\frac{x-x_1}{x_2-x_1},\qquad \text{intercept: } \frac xa+\frac yb=1$$
F: $$\text{general: } ax+by+c=0$$
T: From the general form: $x$-intercept $=-\frac ca$, $y$-intercept $=-\frac cb$; these give two points for the two-point form.
c: u5-line-forms

#F 5.1 Normal form
F: $$x\cos\alpha+y\sin\alpha=p\qquad(p\ge0)$$
F: From $ax+by+c=0$: move $c$ to the right, then divide by $\pm\sqrt{a^2+b^2}$.
N: $p$ = perpendicular distance of the line from the origin; $\alpha$ = angle of that perpendicular with the $x$-axis.
T: Choose the sign of $\sqrt{a^2+b^2}$ that makes the right-hand side ($p$) positive.
c: u5-normal-form

#F 5.1 Family of lines through an intersection
F: $$(a_1x+b_1y+c_1)+k\,(a_2x+b_2y+c_2)=0$$
T: One extra condition (passes through a point, parallel or perpendicular to a line) gives an equation for $k$.
c: u5-family

#F 5.1 Concurrency of three lines
F: $$\begin{vmatrix}a_1&b_1&c_1\\a_2&b_2&c_2\\a_3&b_3&c_3\end{vmatrix}=0$$
T: To find the common point, solve any two of the equations and check the point in the third.
T: Expand along the first row: $a_1(b_2c_3-b_3c_2)-b_1(a_2c_3-a_3c_2)+c_1(a_2b_3-a_3b_2)$.
c: u5-concurrency, f-determinant

#F 5.2 Angle from one line to another
F: $$\tan\theta=\frac{m_2-m_1}{1+m_1m_2}$$
N: $\theta$ is measured **anticlockwise** from $\ell_1$ (slope $m_1$) to $\ell_2$ (slope $m_2$).
T: If $\tan\theta<0$, the angle is obtuse: $\theta=180^\circ-\tan^{-1}|\tan\theta|$.
T: If $1+m_1m_2=0$ the lines are perpendicular ($\theta=90^\circ$).
!: Order matters: swapping $m_1$ and $m_2$ changes the sign of $\tan\theta$.
c: u5-angle-lines

#F 5.2 Interior angles of a triangle
F: $$\tan A=\frac{m_{AC}-m_{AB}}{1+m_{AB}\,m_{AC}}$$
N: Vertices labelled anticlockwise; at each vertex measure from one side to the next, anticlockwise.
T: Label the vertices anticlockwise and, at each vertex, measure from one side to the next anticlockwise.
T: Check: the three angles must add up to $180^\circ$.
c: u5-angle-lines

#F 5.2 Area of a triangle and collinearity
F: $$\Delta=\frac12\left|\begin{vmatrix}x_1&y_1&1\\x_2&y_2&1\\x_3&y_3&1\end{vmatrix}\right|$$
F: $$\Delta=\frac12\big|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\big|$$
T: The three points are **collinear** exactly when this area is zero.
!: Area is never negative: take the absolute value at the end.
c: u5-triangle-area

#F 5.3 Pair of lines through the origin
F: $$ax^2+2hxy+by^2=0$$
F: $$m_1+m_2=-\frac{2h}{b},\qquad m_1m_2=\frac ab$$
N: Real and distinct lines if $h^2>ab$; coincident if $h^2=ab$; imaginary if $h^2<ab$.
T: To find the two lines, factorise, or divide by $x^2$ and solve $bm^2+2hm+a=0$ for $m=\frac yx$.
!: The middle coefficient is $2h$: in $6x^2-5xy-4y^2=0$, $h=-\frac52$, not $-5$.
c: u5-homog-pair

#F 5.3 Angle between the pair
F: $$\tan\theta=\frac{2\sqrt{h^2-ab}}{a+b}$$
F: $$\text{perpendicular}\iff a+b=0,\qquad \text{coincident}\iff h^2=ab$$
T: The lines through the origin perpendicular to $ax^2+2hxy+by^2=0$ are $bx^2-2hxy+ay^2=0$.
c: u5-pair-angle

#F 5.3 Inclination of a line
F: $$m=\tan\alpha,\qquad 0^\circ\le\alpha<180^\circ$$
N: $\alpha$ is the angle from the positive $x$-axis to the line, measured anticlockwise.
T: A negative slope gives an obtuse inclination: $\alpha=180^\circ-\tan^{-1}|m|$.
c: u5-inclination, f-coord
`);

/* ======================= Unit 6 ======================= */
M12.addFormulas(6, String.raw`
#F 6.1 Circle: standard form
F: $$(x-h)^2+(y-k)^2=r^2$$
F: $$\text{parametric: } x=h+r\cos\theta,\quad y=k+r\sin\theta$$
N: Centre $(h,k)$, radius $r$. Centre at the origin: $x^2+y^2=r^2$.
T: Touching both axes: $|h|=|k|=r$; the signs of $h,k$ come from the quadrant.
c: u6-circle-standard

#F 6.1 Circle: general form
F: $$x^2+y^2+2gx+2fy+c=0:\qquad \text{centre }(-g,-f),\qquad r=\sqrt{g^2+f^2-c}$$
T: Make the coefficients of $x^2$ and $y^2$ equal to 1 first (divide through).
T: Or complete the square in $x$ and in $y$ to reach the standard form.
!: The centre is $(-g,-f)$: halve the coefficients and change their signs.
c: u6-circle-general, f-complete-square

#F 6.1 Circle on a given diameter
F: $$(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$$
N: $(x_1,y_1)$ and $(x_2,y_2)$ are the ends of a diameter.
T: Alternatively: centre = midpoint, radius = half the distance.
c: u6-circle-diameter

#F 6.1 Finding a circle from conditions
F: $$\text{3 unknowns }(g,f,c)\ \text{or}\ (h,k,r)\ \Rightarrow\ \text{3 equations}$$
T: "Passes through $(x_1,y_1)$": substitute it. "Centre on a line": substitute $(-g,-f)$ into the line.
T: "Touches a line": perpendicular distance from the centre to the line $=r$.
T: Three points: subtract the equations in pairs to remove $c$, then solve for $g,f$.
c: u6-circle-conditions, u6-perp-distance

#F 6.1 Perpendicular distance from a point to a line
F: $$d=\frac{|ax_1+by_1+c|}{\sqrt{a^2+b^2}}$$
T: Write the line in the form $ax+by+c=0$ first.
c: u6-perp-distance

#F 6.2 Tangent and normal at a point of a circle
F: $$x^2+y^2=r^2:\quad xx_1+yy_1=r^2$$
F: $$x^2+y^2+2gx+2fy+c=0:\quad xx_1+yy_1+g(x+x_1)+f(y+y_1)+c=0$$
T: The normal at a point always passes through the centre: use the two-point form.
T: The tangent is perpendicular to the radius at the point of contact.
c: u6-circle-tangent

#F 6.2 Condition for a line to touch a circle
F: $$y=mx+c\ \text{touches}\ x^2+y^2=a^2\iff c^2=a^2(1+m^2)$$
F: Tangents with slope $m$: $$y=mx\pm a\sqrt{1+m^2}$$
T: For any circle: the line is a tangent when its distance from the centre equals the radius.
T: Parallel to $3x-4y+2=0$ means the tangent is $3x-4y+k=0$; find $k$ from the distance condition.
c: u6-tangency, u6-perp-distance

#F 6.3 Parabola: standard forms
F: | equation | focus | directrix | opens |
| --- | --- | --- | --- |
| $y^2=4ax$ | $(a,0)$ | $x=-a$ | right |
| $y^2=-4ax$ | $(-a,0)$ | $x=a$ | left |
| $x^2=4ay$ | $(0,a)$ | $y=-a$ | up |
| $x^2=-4ay$ | $(0,-a)$ | $y=a$ | down |
N: Vertex $(0,0)$; length of the latus rectum $=4a$.
T: Match the given equation to $4a$: $y^2=12x$ means $4a=12$, so $a=3$.
c: u6-parabola

#F 6.3 Parabola with vertex $(h,k)$
F: $$(y-k)^2=\pm4a(x-h)\qquad\qquad (x-h)^2=\pm4a(y-k)$$
T: Complete the square in the squared variable to reach this form, then shift every feature of the standard parabola by $(h,k)$.
T: The vertex is midway between the focus and the directrix; $a$ is the distance from the vertex to the focus.
c: u6-parabola-shifted, f-complete-square

#F 6.3 Definition: focus and directrix
F: $$|PF|=\text{distance from }P\text{ to the directrix}$$
T: To find a parabola from its focus and directrix, write this equation for $P(x,y)$ and square both sides.
c: u6-parabola, u6-perp-distance

#F 6.3 Tangent and normal to a parabola
F: $$y^2=4ax:\quad \text{tangent at }(x_1,y_1):\ yy_1=2a(x+x_1)$$
F: At $(at^2,2at)$: $$\text{tangent } ty=x+at^2,\qquad \text{normal } y+tx=2at+at^3$$
F: $$y=mx+c\ \text{touches}\ y^2=4ax\iff c=\frac am,\quad\text{point of contact }\Big(\frac a{m^2},\frac{2a}m\Big)$$
T: For a shifted parabola, differentiate implicitly to get the slope at the point.
c: u6-parabola-tangent, u2-tangent-normal

#F 6.4 Ellipse: standard form
F: $$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\quad(a>b)$$
F: $$c^2=a^2-b^2,\qquad e=\frac ca<1,\qquad \text{directrices } x=\pm\frac ae,\qquad \text{latus rectum}=\frac{2b^2}a$$
N: Vertices $(\pm a,0)$, co-vertices $(0,\pm b)$, foci $(\pm c,0)$. Major axis $2a$, minor axis $2b$.
T: The larger denominator goes with the major axis: if it is under $y^2$, the ellipse is vertical and the foci are $(0,\pm c)$.
c: u6-ellipse

#F 6.4 Ellipse with centre $(h,k)$
F: $$\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1\quad\text{(horizontal)},\qquad \frac{(x-h)^2}{b^2}+\frac{(y-k)^2}{a^2}=1\quad\text{(vertical)}$$
T: Find the features of the centred ellipse, then add $(h,k)$ to every point (and to the directrix lines).
T: The centre is the midpoint of the vertices (or of the foci).
c: u6-ellipse-shifted, f-complete-square

#F 6.4 Definition of an ellipse
F: $$|PF|+|PF'|=2a$$
T: "Sum of distances from two fixed points is constant": the two points are the foci and the constant is $2a$.
c: u6-ellipse

#F 6.4 Tangents to an ellipse
F: $$y=mx+c\ \text{touches}\ \frac{x^2}{a^2}+\frac{y^2}{b^2}=1\iff c^2=a^2m^2+b^2$$
F: Tangent at $(x_1,y_1)$: $$\frac{xx_1}{a^2}+\frac{yy_1}{b^2}=1$$
T: Tangent, secant or neither: substitute the line into the ellipse; discriminant $=0$, $>0$, $<0$ respectively.
T: Distance between parallel lines $ax+by+c_1=0$ and $ax+by+c_2=0$: $\dfrac{|c_1-c_2|}{\sqrt{a^2+b^2}}$.
c: u6-ellipse-tangent, u6-tangency

#F 6.5 Hyperbola: standard forms
F: $$\frac{x^2}{a^2}-\frac{y^2}{b^2}=1\ \text{(horizontal)},\qquad \frac{y^2}{a^2}-\frac{x^2}{b^2}=1\ \text{(vertical)}$$
F: $$c^2=a^2+b^2,\qquad e=\frac ca>1,\qquad \text{directrices } x=\pm\frac ae,\qquad \text{latus rectum}=\frac{2b^2}a$$
N: Horizontal: vertices $(\pm a,0)$, foci $(\pm c,0)$, asymptotes $y=\pm\frac bax$. Transverse axis $2a$, conjugate axis $2b$.
T: The positive term tells the direction: $\frac{y^2}{a^2}$ first means a vertical hyperbola with foci $(0,\pm c)$ and directrices $y=\pm\frac ae$.
!: For a hyperbola $c^2=a^2+b^2$ (plus); for an ellipse $c^2=a^2-b^2$ (minus).
c: u6-hyperbola

#F 6.5 Hyperbola with centre $(h,k)$
F: $$\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1,\qquad \frac{(y-k)^2}{a^2}-\frac{(x-h)^2}{b^2}=1$$
T: Work out the centred features, then shift every point and line by $(h,k)$.
c: u6-hyperbola-shifted

#F 6.5 Definition of a hyperbola
F: $$\big||PF|-|PF'|\big|=2a$$
T: Distance between the foci $=2c$; distance between the vertices $=2a$; so $e=\frac{2c}{2a}$.
c: u6-hyperbola

#F 6.5 Tangents and normals to a hyperbola
F: $$y=mx+c\ \text{touches}\ \frac{x^2}{a^2}-\frac{y^2}{b^2}=1\iff c^2=a^2m^2-b^2$$
F: At $(x_1,y_1)$: $$\text{tangent } \frac{xx_1}{a^2}-\frac{yy_1}{b^2}=1,\qquad \text{normal } \frac{a^2x}{x_1}+\frac{b^2y}{y_1}=a^2+b^2$$
T: A normal with slope $m$ is perpendicular to the tangent there, so the tangent's slope at that point is $-\frac1m$.
c: u6-hyperbola-tangent

#F 6.6 Conics in real-life problems
F: Arch or cable (vertex at the top or bottom): $$x^2=\pm4ay$$ Reflector: the source is at the focus.
F: Elliptical track or flower bed: $$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\qquad 2a=\text{length},\ \ 2b=\text{width}$$
T: Put the vertex (or centre) at the origin, read a known point from the measurements (e.g. a base of $120$ m and height $25$ m), and substitute it to find $a$.
T: Gardener's method: the stakes are at the foci ($2c$ apart) and the loop of string has length $2a+2c$.
T: A comet's closest approach to the sun (at the focus) is at the vertex, a distance $a$ from the focus.
c: u6-applications, u6-parabola, u6-ellipse
`);

/* ======================= Unit 7 ======================= */
M12.addFormulas(7, String.raw`
#F 7.1 Equations of motion (constant acceleration)
F: $$v=u+at,\qquad s=ut+\frac12at^2,\qquad 2as=v^2-u^2,\qquad s=\frac{u+v}2\,t$$
N: $u$ = initial velocity, $v$ = final velocity, $a$ = acceleration, $t$ = time, $s$ = displacement.
T: List the three quantities you know and the one you want, then pick the equation that contains exactly those four.
T: "Starts from rest": $u=0$. "Comes to rest": $v=0$. Retardation is a negative acceleration.
c: u7-suvat

#F 7.1 Converting units
F: $$1\ \text{km/h}=\frac{5}{18}\ \text{m/s},\qquad 1\ \text{m/s}=\frac{18}{5}\ \text{km/h}$$
T: Examples: $36$ km/h $=10$ m/s, $54$ km/h $=15$ m/s, $90$ km/h $=25$ m/s.
!: Convert to m/s **before** using the equations of motion with times in seconds.
c: u7-units

#F 7.1 Free fall and vertical motion
F: $$g\approx9.8\ \text{m/s}^2\ \text{(downward)}$$
F: $$\text{thrown up with speed }u:\quad H_{\max}=\frac{u^2}{2g},\qquad t_{\text{top}}=\frac ug,\qquad \text{time to return}=\frac{2u}g$$
T: Choose one direction as positive and keep it: taking up as positive, $a=-g$.
T: "Dropped" means $u=0$. At the highest point $v=0$.
c: u7-free-fall

#F 7.1 Velocity and acceleration with calculus
F: $$v=\frac{dx}{dt},\qquad a=\frac{dv}{dt}=\frac{d^2x}{dt^2},\qquad v=\int a\,dt,\qquad x=\int v\,dt$$
T: Use the given starting values to find each constant of integration.
T: Distance travelled: find when $v=0$ (the particle turns round), integrate each part separately and add the sizes.
!: Displacement can be smaller than distance; the question usually asks for distance.
c: u7-variable, u3-motion
`);

/* ======================= Unit 8 ======================= */
M12.addFormulas(8, String.raw`
#F 8.1 Location of root theorem
F: If $f$ is continuous on $[a,b]$ and $$f(a)\,f(b)<0$$ then $f(c)=0$ for some $c$ between $a$ and $b$.
T: Tabulate $f$ at whole numbers (or tenths) until the sign changes: the root lies in that interval.
!: The function must be continuous on the interval (no break, e.g. no division by zero).
c: u8-lrt

#F 8.1 Graphical method
F: Root of $f(x)=0$ = the $x$-coordinate where the graph of $y=f(x)$ crosses the $x$-axis.
T: Inside an interval of sign change, tabulate $f(x)$ at small steps (e.g. $0.1$, then $0.01$), plot, and read where the curve crosses.
T: Zoom in: the root to 2 decimal places lies between two consecutive table values with opposite signs.
c: u8-graphical, u8-lrt

#F 8.2 Accuracy and tolerance
F: $$|f(c)|<\frac{10^{-n}}2:\qquad n=2\Rightarrow0.005,\qquad n=3\Rightarrow0.0005,\qquad n=4\Rightarrow0.00005$$
T: Keep at least one more decimal place than required while working; round only the final answer.
!: Set the calculator to **radians** whenever $\sin,\cos,\tan$ appear.
c: u8-tolerance

#F 8.2 Bisection method
F: $$c=\frac{a+b}2;\qquad f(a)f(c)<0\Rightarrow\text{new interval }[a,c],\qquad f(c)f(b)<0\Rightarrow[c,b]$$
T: Make a table with columns $a$, $b$, $c$, $f(c)$; each row halves the interval.
T: Stop when $|f(c)|$ is within the tolerance (or the interval is small enough).
c: u8-bisection

#F 8.2 Regula-falsi (false position)
F: $$c=\frac{a\,f(b)-b\,f(a)}{f(b)-f(a)}$$
T: $c$ is where the chord joining $(a,f(a))$ and $(b,f(b))$ meets the $x$-axis. Keep the sub-interval in which the sign still changes.
T: It usually reaches the root in fewer steps than bisection.
c: u8-regula-falsi

#F 8.2 Newton–Raphson method
F: $$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$$
T: First rearrange the equation to $f(x)=0$, e.g. $e^x=4x$ becomes $f(x)=e^x-4x$.
T: Stop when two successive values agree to the required decimals and $|f(x_n)|$ is within the tolerance.
!: The method fails if $f'(x_n)=0$; choose a starting value $x_0$ close to the root.
c: u8-newton

#F 8.3 Trapezium rule
F: $$\int_a^bf(x)\,dx\approx\frac h2\Big[f_0+2\big(f_1+f_2+\cdots+f_{n-1}\big)+f_n\Big],\qquad h=\frac{b-a}n$$
N: $f_i=f(x_i)$ with $x_i=a+ih$; there are $n$ strips and $n+1$ ordinates.
T: Make a table of $x_i$ and $f(x_i)$. First and last ordinates count once; all the middle ones count twice.
T: If $h$ is given instead of $n$, then $n=\dfrac{b-a}h$.
!: For a region under a curve, find the end points first (where the curve meets the $x$-axis).
c: u8-trapezium
`);

/* ======================= Unit 9 ======================= */
M12.addFormulas(9, String.raw`
#F 9.1 Principal ranges and domains
F: | function | domain | principal range |
| --- | --- | --- |
| $\sin^{-1}x$ | $[-1,1]$ | $\left[-\frac\pi2,\frac\pi2\right]$ |
| $\cos^{-1}x$ | $[-1,1]$ | $[0,\pi]$ |
| $\tan^{-1}x$ | $\R$ | $\left(-\frac\pi2,\frac\pi2\right)$ |
| $\csc^{-1}x$ | $|x|\ge1$ | $\left[-\frac\pi2,\frac\pi2\right]$, not $0$ |
| $\sec^{-1}x$ | $|x|\ge1$ | $[0,\pi]$, not $\frac\pi2$ |
| $\cot^{-1}x$ | $\R$ | $(0,\pi)$ |
T: $\sin^{-1},\tan^{-1},\csc^{-1}$ give angles in the 1st or 4th quadrant (negative for negative inputs); $\cos^{-1},\sec^{-1},\cot^{-1}$ give angles in the 1st or 2nd quadrant.
c: u9-inverse-trig, u9-principal-value, u9-domain

#F 9.1 Finding principal values
F: $$\sin^{-1}(-x)=-\sin^{-1}x,\qquad \tan^{-1}(-x)=-\tan^{-1}x,\qquad \cos^{-1}(-x)=\pi-\cos^{-1}x$$
T: Find the reference angle for the positive value, then place it in the principal range with the right sign. Example: $\cos^{-1}\left(-\frac{\sqrt2}2\right)=\pi-\frac\pi4=\frac{3\pi}4$.
T: For $\sec^{-1},\csc^{-1}$ use the reciprocal: $\sec^{-1}\frac2{\sqrt3}=\cos^{-1}\frac{\sqrt3}2=\frac\pi6$.
c: u9-principal-value, f-quadrants

#F 9.1 Expressions like $\sin^{-1}(\cos\theta)$
F: $$\sin^{-1}(\sin\theta)=\theta\ \ \text{only if}\ \ \theta\in\Big[-\frac\pi2,\frac\pi2\Big]$$
T: Work from the inside out: evaluate the inner trig value first, then find the principal value of the outer inverse.
!: $\sin^{-1}\big(\sin\frac{3\pi}4\big)$ is $\frac\pi4$, not $\frac{3\pi}4$: the answer must lie in the principal range.
c: u9-composite

#F 9.1 Domains with inverse trig
F: $$\sin^{-1}u,\ \cos^{-1}u:\ -1\le u\le1;\qquad \sec^{-1}u,\ \csc^{-1}u:\ u\le-1\ \text{or}\ u\ge1;\qquad \tan^{-1}u,\ \cot^{-1}u:\ u\in\R$$
T: Write the condition for the inside $u$, solve it for $x$, then combine with any other condition ($\sqrt{\ }$ needs $\ge0$, $\ln$ needs $>0$).
T: $-1\le\ln x\le1\iff e^{-1}\le x\le e$.
c: u9-domain, f-inequalities

#F 9.1 Reciprocal and complementary relations
F: $$\csc^{-1}x=\sin^{-1}\frac1x,\qquad \sec^{-1}x=\cos^{-1}\frac1x,\qquad \cot^{-1}x=\tan^{-1}\frac1x\ \ (x>0)$$
F: $$\sin^{-1}x+\cos^{-1}x=\frac\pi2,\qquad \tan^{-1}x+\cot^{-1}x=\frac\pi2,\qquad \sec^{-1}x+\csc^{-1}x=\frac\pi2$$
c: u9-relations

#F 9.1 Converting with a right triangle
F: $$\theta=\sin^{-1}\frac{\text{opp}}{\text{hyp}}\ \Rightarrow\ \cos\theta=\frac{\text{adj}}{\text{hyp}},\ \tan\theta=\frac{\text{opp}}{\text{adj}},\ \dots\qquad \text{adj}=\sqrt{\text{hyp}^2-\text{opp}^2}$$
T: Example: $\cos^{-1}\frac8{17}$: adjacent $8$, hypotenuse $17$, so opposite $15$ and the angle is also $\sin^{-1}\frac{15}{17}$.
T: Common triples: $3,4,5$; $5,12,13$; $7,24,25$; $8,15,17$.
c: u9-triangle, f-pythagoras

#F 9.1 Double-angle forms
F: $$2\tan^{-1}x=\tan^{-1}\frac{2x}{1-x^2}\ \ (|x|<1),\qquad 2\sin^{-1}x=\sin^{-1}\Big(2x\sqrt{1-x^2}\Big)\ \ \Big(|x|\le\tfrac1{\sqrt2}\Big)$$
F: $$2\cos^{-1}x=\cos^{-1}(2x^2-1),\qquad 2\tan^{-1}x=\cos^{-1}\frac{1-x^2}{1+x^2}\ \ (x\ge0)$$
T: They come from $\tan2\theta$, $\sin2\theta=2\sin\theta\cos\theta$, $\cos2\theta=2\cos^2\theta-1$ with $\theta$ the inverse angle.
c: u9-double

#F 9.1 Half of an inverse angle
F: $$\cos\frac\alpha2=\sqrt{\frac{1+\cos\alpha}2},\qquad \sin\frac\alpha2=\sqrt{\frac{1-\cos\alpha}2},\qquad \tan\frac\alpha2=\frac{\sin\alpha}{1+\cos\alpha}=\frac{1-\cos\alpha}{\sin\alpha}$$
T: Let $\alpha$ be the inverse angle (e.g. $\alpha=\cot^{-1}\frac5{12}$), read $\sin\alpha$ and $\cos\alpha$ from a right triangle, then use these formulas.
T: If $\alpha$ is acute, $\frac\alpha2$ is acute too, so take the positive square root.
c: u9-half-angle-eval

#F 9.2 Sum and difference formulas
F: $$\tan^{-1}x+\tan^{-1}y=\tan^{-1}\frac{x+y}{1-xy}\ \ (xy<1),\qquad \tan^{-1}x-\tan^{-1}y=\tan^{-1}\frac{x-y}{1+xy}$$
F: $$\sin^{-1}x\pm\sin^{-1}y=\sin^{-1}\Big(x\sqrt{1-y^2}\pm y\sqrt{1-x^2}\Big)$$
F: $$\cos^{-1}x\pm\cos^{-1}y=\cos^{-1}\Big(xy\mp\sqrt{(1-x^2)(1-y^2)}\Big)$$
T: If $x>0$, $y>0$ and $xy>1$: $\tan^{-1}x+\tan^{-1}y=\pi+\tan^{-1}\dfrac{x+y}{1-xy}$.
T: To mix types (e.g. $\sin^{-1}$ with $\cos^{-1}$), first convert one of them with a right triangle.
!: Note the opposite signs: in the $\cos^{-1}$ formula a "$+$" on the left gives a "$-$" inside.
c: u9-sum-formulas

#F 9.2 Proving with the tangent of both sides
F: $$\tan(\tan^{-1}x)=x,\qquad \tan(\pi-\theta)=-\tan\theta,\qquad \tan\Big(\frac\pi4\Big)=1$$
T: For "$\dots=\frac\pi4$" or "$\dots=\pi$" proofs: move one term to the other side and take the tangent of both sides.
T: Combine two terms at a time with the sum formula.
c: u9-sum-formulas, f-compound

#F 9.2 Trig of an inverse function
F: $$\cos(\sin^{-1}x)=\sqrt{1-x^2},\qquad \sin(\cos^{-1}x)=\sqrt{1-x^2},\qquad \sec^2(\tan^{-1}x)=1+x^2,\qquad \csc^2(\cot^{-1}x)=1+x^2$$
T: Let $\theta$ = the inverse value, then use $\sin^2\theta+\cos^2\theta=1$, $1+\tan^2\theta=\sec^2\theta$ or $1+\cot^2\theta=\csc^2\theta$.
c: u9-triangle, f-trig-identities
`);

/* ======================= Unit 10 ======================= */
M12.addFormulas(10, String.raw`
#F 10.1 General solutions
F: $$\sin x=k:\quad x=\alpha+2n\pi\ \ \text{or}\ \ x=\pi-\alpha+2n\pi$$
F: $$\cos x=k:\quad x=\pm\alpha+2n\pi,\qquad \tan x=k:\quad x=\alpha+n\pi\qquad(n\in\Z)$$
N: $\alpha$ is one solution (e.g. the principal value). Periods: $2\pi$ for $\sin,\cos,\sec,\csc$; $\pi$ for $\tan,\cot$.
T: Find all solutions in $[0,2\pi]$ first using the quadrant signs (All, Sin, Tan, Cos), then add the period.
!: Write "$n\in\Z$" with every general solution.
c: u10-trig-eq, f-quadrants

#F 10.1 Equal ratios
F: $$\sin A=\sin B\iff A=B+2n\pi\ \text{or}\ A=\pi-B+2n\pi$$
F: $$\cos A=\cos B\iff A=\pm B+2n\pi,\qquad \tan A=\tan B\iff A=B+n\pi$$
T: To compare a sine with a cosine, use $\cos\theta=\sin\left(\frac\pi2-\theta\right)$.
c: u10-trig-eq

#F 10.1 Reducing to one ratio
F: $$\sin^2x+\cos^2x=1,\qquad 1+\tan^2x=\sec^2x,\qquad 1+\cot^2x=\csc^2x$$
F: $$\sin2x=2\sin x\cos x,\qquad \cos2x=2\cos^2x-1=1-2\sin^2x$$
F: $$\sin A\cos B\pm\cos A\sin B=\sin(A\pm B)$$
T: Use the identities to get **one** trig ratio (often a quadratic in it), or a product equal to zero.
T: $\sin^3x\cos x+\cos^3x\sin x=\sin x\cos x(\sin^2x+\cos^2x)=\frac12\sin2x$.
c: u10-identities, f-trig-identities, f-compound

#F 10.1 Factorising instead of dividing
F: $$AB=0\iff A=0\ \text{or}\ B=0$$
!: Never divide both sides by $\sin x$ or $\cos x$: you lose the solutions where it is zero. Factor it out instead.
T: A quadratic in $\cos x$: put $c=\cos x$, solve, then reject values outside $[-1,1]$.
c: u10-identities, f-zero-product, f-factor

#F 10.1 Extraneous roots
F: After squaring (or multiplying by an expression), **check every root in the original equation**.
T: Also reject any root that makes a denominator zero (e.g. $\sin x=0$ in $\frac{1+\cos x}{\sin x}$).
c: u10-extraneous

#F 10.2 Graphical solution
F: Solutions of $f(x)=g(x)$ = the $x$-coordinates where the graphs of $y=f(x)$ and $y=g(x)$ intersect.
T: Tabulate both functions at the same $x$ values (in radians) on the given interval and plot them on one set of axes.
T: Read the crossings, then refine with a few extra values near each one.
c: u10-graphical

#F 10.2 Trigonometry in real-life problems
F: Angle of elevation or depression: $$\tan\theta=\frac{\text{opposite}}{\text{adjacent}}$$
F: Work done: $$W=Fd\cos\theta$$
F: Angle subtended at distance $d$ by the part of a pole between heights $h_1$ and $h_2$: $$\theta=\tan^{-1}\frac{h_2}{d}-\tan^{-1}\frac{h_1}{d}$$
T: Draw the diagram, mark the right angles, and write each angle using $\tan^{-1}$; combine angles with the inverse tan difference formula.
c: u10-applications, u9-sum-formulas
`);

/* ======================= Unit 11 ======================= */
M12.addFormulas(11, String.raw`
#F 11.1 Scalar and vector-valued functions
F: Scalar function: $f(t)$ is one number. Vector-valued function:
$$\vr(t)=\langle f(t),g(t),h(t)\rangle$$
$$\vr(t)=f(t)\,\ii+g(t)\,\jj+h(t)\,\kk$$
T: Count the outputs: one number is a scalar function; two or more components make a vector-valued function.
c: u11-scalar-vector

#F 11.1 Constructing vector functions
F: $$\vr(t)=x(t)\,\ii+y(t)\,\jj\ \big(+\,z(t)\,\kk\big)$$
F: $$\text{circle: } \vr(t)=R\cos\omega t\,\ii+R\sin\omega t\,\jj,\qquad \text{parabola: } \vr(t)=t\,\ii+t^2\,\jj$$
F: $$\text{spiral rising (helix): } \vr(t)=a\cos t\,\ii+a\sin t\,\jj+ct\,\kk$$
T: Describe how each coordinate changes with time, then put the components together.
c: u11-construct

#F 11.1 Domain and range
F: $$D_{\vr}=D_f\cap D_g\cap D_h$$
N: $D_f$ = domain of the component $f$, and so on: $t$ must be allowed in **every** component.
T: Find the allowed $t$ for each component separately ($\sqrt t$: $t\ge0$; $\ln t$: $t>0$; $\frac1{t+4}$: $t\ne-4$), then take the overlap.
T: The range is the set of output vectors: the curve traced out. Eliminate $t$ to recognise it (e.g. $\cos^2t+\sin^2t=1$ gives the unit circle).
c: u11-domain-range, u9-domain

#F 11.2 Derivative of a vector function
F: $$\vr'(t)=\lim_{\Delta t\to0}\frac{\vr(t+\Delta t)-\vr(t)}{\Delta t}$$
F: $$\vr'(t)=f'(t)\,\ii+g'(t)\,\jj+h'(t)\,\kk$$
T: Differentiate each component separately with the usual rules (product, quotient, chain).
T: To find $\vr'(t_0)$, differentiate first and substitute $t=t_0$ afterwards.
!: A component that is missing (zero) stays zero in the derivative.
c: u11-derivative

#F 11.2 Rules you will need
F: $$(uv)'=u'v+uv',\qquad \Big(\frac uv\Big)'=\frac{u'v-uv'}{v^2},\qquad \frac{d}{dt}f\big(g(t)\big)=f'\big(g(t)\big)g'(t)$$
F: $$\frac{d}{dt}\ln u=\frac{u'}u,\qquad \frac{d}{dt}\tan^{-1}t=\frac1{1+t^2},\qquad \lim_{u\to0}\frac{\sin u}{u}=1$$
T: If a component is not defined at $t_0$ (like $\frac{\sin t^2}{t}$ at $0$), use its limit and the definition of the derivative.
c: u2-basic-rules, u2-chain-rule, u2-log-derivs, u2-inv-trig-derivs, f-limits
`);
