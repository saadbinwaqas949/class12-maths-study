/* Unit 1 · Graphical Representation of Functions */
M12.addConcepts(1, String.raw`
#C u1-quad-factored Quadratic in factored form
pre: f-zero-product, f-functions
R: $y=a(x-h)(x-k)$ shows the roots $h,k$ directly, opens up if $a>0$ and down if $a<0$, and crosses the $y$-axis at $ahk$.
F: $$y=a(x-h)(x-k):\quad \text{roots } x=h,\ x=k;\quad \text{vertex at } x=\frac{h+k}2;\quad y\text{-intercept}=ahk$$
B: Every quadratic that crosses the $x$-axis can be written as $y=a(x-h)(x-k)$. Each piece tells you something:
- $a$: the **direction**. $a>0$ gives a U shape (opens upward); $a<0$ gives an upside-down U.
- $h$ and $k$: the **$x$-intercepts** (roots), because $y=0$ exactly when $x=h$ or $x=k$.
- the **vertex** lies halfway between the roots, at $x=\frac{h+k}{2}$; substitute this $x$ to get its $y$.
- the **$y$-intercept**: put $x=0$ to get $y=a(-h)(-k)=ahk$.
If $h=k$ the form is $y=a(x-h)^2$: the parabola only **touches** the $x$-axis at $(h,0)$, which is also the vertex.
X: **Why the vertex is midway.** A parabola is symmetric about a vertical line (its axis). The two roots are mirror images in that line, so the line passes through their midpoint $\frac{h+k}2$, and the vertex sits on it.
**Sketching recipe:** direction → roots → vertex → $y$-intercept → one or two extra points → smooth symmetric curve.
E: Sketch $y=2(x-1)(x-3)$. Here $a=2>0$ (opens up), roots $1$ and $3$, vertex at $x=2$ with $y=2(1)(-1)=-2$, $y$-intercept $2(-1)(-3)=6$. Plot $(1,0),(3,0),(2,-2),(0,6)$ and the mirror point $(4,6)$.
E: $y=-4x^2-8x-4=-4(x^2+2x+1)=-4(x+1)^2$: opens down and touches the $x$-axis only at $(-1,0)$, its vertex.
M: $y=3(x+1)(x-1)$ has root $x=-1$ (not $+1$) from the factor $x+1$: set each factor equal to zero.

#C u1-parabola-features Vertex, axis and intercepts of a parabola
pre: u1-quad-factored, f-complete-square
R: The vertex is the turning point; the axis of symmetry is the vertical line through it; intercepts come from putting $x=0$ or $y=0$.
B: For $y=ax^2+bx+c$ the axis is $x=-\dfrac{b}{2a}$. Completing the square gives the vertex form $y=a(x-p)^2+q$ with vertex $(p,q)$.
A good sketch shows: the direction, the vertex, both intercepts and the symmetry.
X: When the roots are not nice numbers, use the vertex form instead of factors. For example $y=x^2-6x+9=(x-3)^2$ has vertex $(3,0)$.
E: $y=x^2+4x+1$: axis $x=-\frac{4}{2}=-2$, vertex $y=4-8+1=-3$, so the vertex is $(-2,-3)$.
M: The axis formula is $-\frac{b}{2a}$, not $\frac{b}{2a}$.

#C u1-quad-from-graph Finding a quadratic from its graph
pre: u1-quad-factored, f-linear-eq
R: Read the roots $h,k$ from the graph, write $y=a(x-h)(x-k)$, then use one more point to find $a$.
B: A parabola is fixed by its two roots plus one more point.
1. Write $y=a(x-h)(x-k)$ using the given $x$-intercepts.
2. Substitute the extra point $(x_0,y_0)$ and solve for $a$.
3. Write the final equation (expanded if asked).
If the graph only **touches** the $x$-axis at $x=h$, use $y=a(x-h)^2$.
E: Roots $1$ and $2$, passing through $(3,4)$: $4=a(3-1)(3-2)=2a\Rightarrow a=2$, so $y=2(x-1)(x-2)=2x^2-6x+4$.
M: A root at $x=-2$ gives the factor $(x+2)$, not $(x-2)$.

#C u1-alg-trans Algebraic and transcendental functions
pre: f-functions
R: Algebraic functions are built from $x$ by $+,-,\times,\div$ and roots; any function that is not algebraic (exponential, logarithmic, trigonometric) is transcendental.
B: Examples of algebraic functions: polynomials such as $x^3-2x$, rational functions such as $\dfrac{x+1}{x-4}$, and roots such as $\sqrt[3]{x^2+5}$.
Transcendental functions "transcend" algebra: $a^x$, $\ln x$, $\sin x$, $\sin^{-1}x$ and combinations of them.
E: $\sqrt{x^2+1}$ is algebraic; $e^{x}+x^2$ is transcendental (it contains $e^x$).

#C u1-exponential Exponential functions
pre: f-indices, f-functions, f-e-number
R: $f(x)=a^x$ with $a>0,\ a\ne1$: domain $\R$, every value positive, range $(0,\infty)$, $y$-intercept $(0,1)$, no $x$-intercept, one-to-one.
F: $$f(x)=a^x\ (a>0,\ a\neq1):\quad \text{domain } \R,\quad \text{range } (0,\infty),\quad f(0)=1$$
B: In $a^x$ the variable is in the **exponent**. Key facts:
- It is defined for every real $x$, so the **domain is $\R$**, and the graph is one unbroken curve.
- $a^x>0$ for every $x$, so the graph lies **above** the $x$-axis and there is **no $x$-intercept**.
- $a^0=1$, so every exponential graph passes through **$(0,1)$**.
- Its values cover every positive number, so the **range is $(0,\infty)$**.
- Different inputs give different outputs: $a^x$ is **one-to-one**, so $a^p=a^q\Rightarrow p=q$.
The base can be any positive number except 1, for example $2^x$, $10^x$ or $e^x$.
X: To sketch, make a table of values, plot the points and join them with a smooth curve that stays above the $x$-axis. For $2^x$: $x=-2,-1,0,1,2$ gives $\frac14,\frac12,1,2,4$.
The base $e\approx2.718$ gives the **natural exponential** $e^x$, the most important one in calculus.
E: For $f(x)=2^{x}$: $f(-1)=\tfrac12$, $f(0)=1$, $f(3)=8$. All values are positive.
M: $a^x$ is never zero or negative, so equations like $3^x=-\tfrac32$ have **no** solution.

#C u1-hyperbolic Hyperbolic functions
pre: u1-exponential
R: $\sinh x=\dfrac{e^x-e^{-x}}2$, $\cosh x=\dfrac{e^x+e^{-x}}2$, and $\tanh,\coth,\operatorname{sech},\operatorname{csch}$ are built from them like the trig ratios.
F: $$\sinh x=\frac{e^x-e^{-x}}{2},\quad \cosh x=\frac{e^x+e^{-x}}{2},\quad \tanh x=\frac{\sinh x}{\cosh x},\quad \coth x=\frac{\cosh x}{\sinh x},\quad \sech x=\frac1{\cosh x},\quad \csch x=\frac1{\sinh x}$$
B: | function | domain | range |
| --- | --- | --- |
| $\sinh x$ | $\R$ | $\R$ |
| $\cosh x$ | $\R$ | $[1,\infty)$ |
| $\tanh x$ | $\R$ | $(-1,1)$ |
| $\coth x$ | $\R\setminus\{0\}$ | $(-\infty,-1)\cup(1,\infty)$ |
| $\sech x$ | $\R$ | $(0,1]$ |
| $\csch x$ | $\R\setminus\{0\}$ | $\R\setminus\{0\}$ |
$\coth$ and $\csch$ exclude $0$ because $\sinh 0=0$ would be in a denominator.
X: They are called *hyperbolic* because $x=\cosh t,\ y=\sinh t$ satisfies $x^2-y^2=1$, the equation of a hyperbola, just as $\cos t,\sin t$ satisfy $x^2+y^2=1$ (a circle).
Useful values: $\sinh0=0$, $\cosh0=1$.
E: $\tanh x=\dfrac{\sinh x}{\cosh x}=\dfrac{e^x-e^{-x}}{e^x+e^{-x}}$. Multiplying top and bottom by $e^x$: $\tanh x=\dfrac{e^{2x}-1}{e^{2x}+1}$.
M: $\cosh x$ has a **plus** sign; $\sinh x$ has the **minus**.

#C u1-hyp-identities Hyperbolic identities
pre: u1-hyperbolic, f-expand
R: The master identity is $\cosh^2x-\sinh^2x=1$; dividing it by $\cosh^2x$ or $\sinh^2x$ gives the others.
F: $$\cosh^2x-\sinh^2x=1,\quad 1-\tanh^2x=\sech^2x,\quad \coth^2x-1=\csch^2x,\quad \sinh2x=2\sinh x\cosh x,\quad \cosh2x=\cosh^2x+\sinh^2x$$
B: **Two ways to prove a hyperbolic identity:**
1. Replace every function by exponentials and simplify (always works).
2. Start from a known identity and divide or rearrange (quicker).
Proof of the master identity: $\cosh^2x-\sinh^2x=\dfrac{(e^x+e^{-x})^2-(e^x-e^{-x})^2}{4}=\dfrac{(e^{2x}+2+e^{-2x})-(e^{2x}-2+e^{-2x})}4=\dfrac44=1$.
X: Notice how these mirror trig identities with sign changes: $\cos^2+\sin^2=1$ becomes $\cosh^2-\sinh^2=1$ (Osborn's rule: change the sign of any product of two sines).
The key algebra fact is $e^x\cdot e^{-x}=1$, which produces the constant terms.
E: Show $\cosh2x=1+2\sinh^2x$: $1+2\sinh^2x=1+2\cdot\dfrac{e^{2x}-2+e^{-2x}}4=\dfrac{e^{2x}+e^{-2x}}2=\cosh2x$.
M: $(e^x-e^{-x})^2=e^{2x}-2+e^{-2x}$: the middle term is $-2$, because $2\cdot e^x\cdot e^{-x}=2$.

#C u1-inv-hyperbolic Inverse hyperbolic functions as logarithms
pre: u1-hyperbolic, f-quadratic-formula, f-logs
R: Write $x=\sinh y$ (or another), turn it into a quadratic in $e^y$, solve, keep the root that is allowed, and take $\ln$.
F: $$\sinh^{-1}x=\ln\big(x+\sqrt{x^2+1}\big),\ \ \cosh^{-1}x=\ln\big(x+\sqrt{x^2-1}\big),\ \ \tanh^{-1}x=\tfrac12\ln\frac{1+x}{1-x},$$ $$\coth^{-1}x=\tfrac12\ln\frac{x+1}{x-1},\ \ \sech^{-1}x=\ln\frac{1+\sqrt{1-x^2}}{x},\ \ \csch^{-1}x=\ln\Big(\frac1x+\sqrt{\frac1{x^2}+1}\Big)$$
B: **Method** (shown for $\sinh^{-1}$):
1. Let $y=\sinh^{-1}x$, so $x=\sinh y=\dfrac{e^y-e^{-y}}2$.
2. Multiply by $2e^y$: $2xe^y=e^{2y}-1$, i.e. $(e^y)^2-2x(e^y)-1=0$, a quadratic in $u=e^y$.
3. Quadratic formula: $e^y=x\pm\sqrt{x^2+1}$.
4. $e^y>0$ but $x-\sqrt{x^2+1}<0$, so keep the $+$ sign.
5. Take $\ln$: $y=\ln\big(x+\sqrt{x^2+1}\big)$.
X: Choosing the sign is the only real thinking step. Use what you know about $e^y$: it is always positive, and if the range of the inverse is $[0,\infty)$ then $y\ge0$, so $e^y\ge1$.
Domains: $\cosh^{-1}$ needs $x\ge1$, $\tanh^{-1}$ needs $|x|<1$, $\coth^{-1}$ needs $|x|>1$, $\sech^{-1}$ needs $0<x\le1$, $\csch^{-1}$ needs $x\ne0$.
E: $\sinh^{-1}\!\left(\tfrac34\right)=\ln\!\left(\tfrac34+\sqrt{\tfrac9{16}+1}\right)=\ln\!\left(\tfrac34+\tfrac54\right)=\ln2$.
M: For $\tanh$ and $\coth$ it is easier to multiply top and bottom by $e^y$ first, giving $\dfrac{e^{2y}-1}{e^{2y}+1}$; then solve for $e^{2y}$ (a linear equation, no quadratic needed).

#C u1-log-function The logarithmic function
pre: f-logs, f-inverse-fn, u1-exponential
R: $y=\log_ax$ is the inverse of $y=a^x$: domain $(0,\infty)$, range $\R$; $\ln x$ uses base $e$.
B: Because $\log_a x$ undoes $a^x$, the facts swap: the domain of $\log_ax$ is the range of $a^x$, namely $x>0$, and its range is all real numbers.
Its graph is the reflection of the graph of $a^x$ in the line $y=x$, and it passes through $(1,0)$ because $\log_a1=0$.
X: Solving any equation or inequality with $\log$ starts by writing the **domain conditions**: everything inside a logarithm must be positive. Answers that break these conditions are rejected.
E: Domain of $\ln(x^2-9)$: $x^2-9>0\Rightarrow x<-3$ or $x>3$.
M: Forgetting the domain and keeping a "solution" that makes a log argument zero or negative.

#C u1-modulus The modulus (absolute value) function
pre: f-abs
R: $f(x)=|x|$ is a V-shaped graph with its corner at the origin and arms $y=x$ (right) and $y=-x$ (left).
B: $|x|$ is defined piece by piece: $x$ for $x\ge0$ and $-x$ for $x<0$. Points: $(0,0),(2,2),(-2,2)$.
After transformations, $y=a|bx-c|+d$ is still a V; the corner is where $bx-c=0$.
E: $y=|x+2|$ has its corner at $(-2,0)$.
M: The corner of $|2x-5|$ is at $x=2.5$, not at $x=5$.

#C u1-inverse-graph Inverse functions from graphs
pre: f-inverse-fn
R: The graph of $f^{-1}$ is the mirror image of the graph of $f$ in the line $y=x$; only one-to-one functions have inverses.
B: **Method:** draw $f$, draw the line $y=x$, and reflect points: $(a,b)$ on $f$ becomes $(b,a)$ on $f^{-1}$.
Use the **horizontal line test** to check that $f$ is one-to-one first.
E: Reflecting $y=e^x$ (through $(0,1)$ and $(1,e)$) in $y=x$ gives $y=\ln x$ (through $(1,0)$ and $(e,1)$).

#C u1-shift Shifting graphs (translations)
pre: f-functions
R: $y=f(x-h)$ moves the graph $h$ units right; $y=f(x)+k$ moves it $k$ units up.
F: $$y=f(x-h)+k:\quad \text{right } h \ (\text{left if } h<0),\quad \text{up } k\ (\text{down if } k<0)$$
B: **Horizontal shifts work "opposite" to the sign.** In $f(x-3)$ the graph moves **right** by 3, because the new graph reaches the old value $f(0)$ only when $x-3=0$, i.e. at $x=3$.
**Vertical shifts work as expected:** $f(x)+2$ lifts every point by 2.
X: Shifting does not change the shape, only the position. A point $(a,b)$ on $y=f(x)$ moves to $(a+h,\ b+k)$ on $y=f(x-h)+k$.
E: $f(x)=e^x$ shifted 2 units left is $e^{x+2}$; then 1 unit down is $e^{x+2}-1$.
M: $f(x+2)$ is a shift **left** by 2.

#C u1-scale Stretching, compressing and reflecting
pre: u1-shift
R: $y=af(x)$ stretches vertically by $a$ (compresses if $0<a<1$); $y=f(bx)$ compresses horizontally by $b$ (stretches if $0<b<1$); negatives reflect.
F: $$y=a\,f(x):\ \text{vertical scale by } a,\qquad y=f(bx):\ \text{horizontal scale by } \tfrac1b$$
B: - **Vertical stretch by 2:** multiply the whole function by 2: $y=2f(x)$.
- **Vertical compression by 2:** multiply by $\tfrac12$: $y=\tfrac12f(x)$.
- **Horizontal compression by 2:** replace $x$ by $2x$: $y=f(2x)$ (points move twice as close to the $y$-axis).
- **Horizontal stretch by 3:** replace $x$ by $\tfrac x3$: $y=f\!\left(\tfrac x3\right)$.
- $y=-f(x)$ reflects in the $x$-axis; $y=f(-x)$ reflects in the $y$-axis.
X: Horizontal changes act on $x$ *before* $f$ is applied, so they feel backwards: multiplying $x$ by 2 makes the graph narrower, not wider.
A point $(p,q)$ on $y=f(x)$ moves to $(p,aq)$ on $y=af(x)$ and to $(\tfrac pb,q)$ on $y=f(bx)$.
E: A vertical stretch of $y=x^2$ by 3 gives $y=3x^2$; the point $(1,1)$ moves to $(1,3)$.
M: "Compress vertically by a factor 2" means multiply by $\tfrac12$, not by 2.

#C u1-transform-sequence Applying transformations in order
pre: u1-shift, u1-scale
R: Apply the changes one at a time, each to the *current* formula: horizontal changes replace $x$, vertical changes act on the whole expression.
B: **Rules for each step:**
- shift right $h$: replace every $x$ by $x-h$;
- horizontal compression by $b$: replace every $x$ by $bx$;
- vertical stretch by $a$: multiply the whole current expression by $a$;
- shift up $k$: add $k$ to the whole expression.
X: Order matters. Shifting $|x|$ right by 3 gives $|x-3|$; *then* compressing horizontally by 2 replaces $x$ by $2x$, giving $|2x-3|$, whose corner is at $x=1.5$. Doing it the other way round ($|2x|$ then shift) would give $|2(x-3)|=|2x-6|$, a different graph.
E: Start with $f(x)=\dfrac{x}{x+1}$. Vertical stretch by 2: $\dfrac{2x}{x+1}$. Shift 1 down: $\dfrac{2x}{x+1}-1=\dfrac{x-1}{x+1}$.
M: Applying a horizontal change to the constant terms too: after $|x-3|$, compressing gives $|2x-3|$, not $|2x-6|$.

#C u1-exp-eq Solving exponential equations
pre: f-indices, f-logs, f-factor, u1-exponential
R: Make the bases equal and compare exponents, or take logs of both sides, or substitute $u=a^x$ to get a quadratic.
B: Three standard methods:
1. **Same base:** $4^{x-1}=8\Rightarrow 2^{2x-2}=2^3\Rightarrow 2x-2=3\Rightarrow x=\tfrac52$ (uses one-to-one).
2. **Take logarithms:** $2^{2x}=3^{5x+3}\Rightarrow 2x\ln2=(5x+3)\ln3$, then solve the linear equation.
3. **Substitute $u=a^x$:** when $a^x$ and $a^{2x}$ (or $a^{-x}$) appear together. Remember $u>0$, so reject negative values of $u$.
X: Spot hidden squares: $9^x=(3^x)^2$, $4^x=(2^x)^2$, $3^{x+1}=3\cdot3^x$, $2^{1-x}=\dfrac{2}{2^x}$, $2^{-x}=\dfrac1{2^x}$.
E: Solve $4^x-6\cdot2^x+8=0$. Let $u=2^x$: $u^2-6u+8=0\Rightarrow(u-2)(u-4)=0\Rightarrow u=2$ or $4\Rightarrow x=1$ or $2$.
M: Keeping a root like $u=-\tfrac32$: $a^x$ can never be negative.

#C u1-log-eq Solving logarithmic equations
pre: f-logs, f-quadratic-formula, u1-log-function
R: Write the domain conditions, use log laws to get one log on each side, drop the logs (one-to-one), solve, and check every root against the domain.
B: Steps:
1. **Domain:** every log argument $>0$ (and a log base $>0$, $\ne1$).
2. Combine logs: $\log A+\log B=\log(AB)$.
3. $\log_a P=\log_a Q\Rightarrow P=Q$; or $\log_a P=c\Rightarrow P=a^c$.
4. Solve and **reject** answers outside the domain.
X: Example: $\log x+\log(x-3)=1$: domain $x>3$; $\log[x(x-3)]=1\Rightarrow x^2-3x=10\Rightarrow(x-5)(x+2)=0$; keep $x=5$, reject $x=-2$.
E: Solve $\log_x(x^2-3x+2)=2$: $x^2-3x+2=x^2\Rightarrow x=\tfrac23$. Base $\tfrac23$ is valid and $x^2-3x+2=\tfrac49>0$. ✓
M: Not checking the domain at the end is the most common way to lose marks here.

#C u1-exp-log-ineq Exponential and logarithmic inequalities
pre: f-inequalities, u1-exp-eq, u1-log-eq
R: With a base greater than 1 the inequality keeps its direction when you remove the exponential or log; with a base between 0 and 1 it reverses. Always add the domain.
F: $$a>1:\ \ a^p<a^q\iff p<q,\ \ \log_aP<\log_aQ\iff P<Q;\qquad 0<a<1:\ \text{the inequality reverses}$$
B: **Steps for a log inequality:**
1. Domain: each argument $>0$.
2. Compare the arguments, keeping the sign if the base is $>1$, reversing it if $0<$ base $<1$.
3. Solve, then **intersect** with the domain.
For exponential inequalities, a substitution $u=a^x$ often leads to a quadratic inequality; remember $u>0$.
X: Check the rule with numbers: $\log_{1/3}9=-2$ and $\log_{1/3}3=-1$, so $\log_{1/3}9<\log_{1/3}3$ even though $9>3$. With a base below 1 the order flips.
E: $\log_3(x+1)>\log_3(7-x)$: domain $-1<x<7$; base $3>1$ so $x+1>7-x\Rightarrow x>3$. Answer $(3,7)$.
M: Forgetting to flip the inequality for a base between 0 and 1.

#C u1-growth-decay Exponential growth and decay
pre: f-e-number, f-logs
R: $N=N_0e^{kt}$: $N_0$ is the starting amount, $k>0$ growth, $k<0$ decay; solve for $t$ or $k$ by taking $\ln$.
F: $$N=N_0e^{kt}\quad\Rightarrow\quad t=\frac{1}{k}\ln\frac{N}{N_0},\qquad k=\frac1t\ln\frac{N}{N_0}$$
B: To find the **time**: divide by $N_0$, take $\ln$, divide by $k$.
To find the **constant $k$**: use a known pair $(t,N)$ in the same way.
X: Doubling time: $N=2N_0\Rightarrow e^{kt}=2\Rightarrow t=\frac{\ln2}k$. Half-life (decay): $e^{kt}=\tfrac12\Rightarrow t=\frac{\ln2}{|k|}$.
E: $N=200e^{0.1t}$ reaches $600$ when $e^{0.1t}=3$, i.e. $t=\dfrac{\ln3}{0.1}\approx10.99$.
M: Taking $\ln$ of each term separately: $\ln(300e^{0.02t})=\ln300+0.02t$, not $300\cdot0.02t$.

#C u1-decibel Sound level in decibels
pre: f-logs
R: Sound level $L=10\log\dfrac{I}{I_0}$ dB, with reference intensity $I_0=10^{-12}\ \text{W/m}^2$.
F: $$L=10\log_{10}\frac{I}{I_0},\qquad I=I_0\cdot10^{L/10}$$
B: Every factor of $10$ in intensity adds $10$ dB. To go backwards from $L$ to $I$, divide by 10 and undo the log: $\dfrac{I}{I_0}=10^{L/10}$.
E: $I=10^{-9}$: $L=10\log\dfrac{10^{-9}}{10^{-12}}=10\log10^3=30$ dB.

#C u1-compound-interest Compound interest (compounded annually)
pre: f-indices, f-logs
R: A principal $P$ invested at a yearly rate $r$ (as a decimal), compounded annually, grows to $A=P(1+r)^t$ after $t$ years.
F: $$A=P(1+r)^t,\qquad t=\frac{\ln(A/P)}{\ln(1+r)}$$
B: $P$ is the principal, $r$ the yearly rate as a decimal ($6\%=0.06$), $t$ the time in years.
To find $t$, divide by $P$ and take logs: $t=\dfrac{\ln(A/P)}{\ln(1+r)}$.
E: Rs 2000 at 5% compounded annually for 2 years: $A=2000(1.05)^2=$ Rs 2205.
M: Using $6$ instead of $0.06$ for the rate.
`);

M12.addQuestions(1, String.raw`
#Q 1.1 1(i)
Q: Sketch the graph of $y=3(x+1)(x-1)$ using factorization.
T: u1-quad-factored, u1-parabola-features
S: Compare with $y=a(x-h)(x-k)$: here $a=3,\ h=-1,\ k=1$. Since $a=3>0$, the parabola **opens upward**.
W: The factored form tells us the direction (from $a$) and the roots (from $h,k$) without any calculation.
C: u1-quad-factored
X: Write the factored form next to the given one: $y=a(x-h)(x-k)$ and $y=3(x+1)(x-1)$.
Y: Lining them up shows which number plays which part.
X: The number in front is $a=3$.
X: $(x+1)=(x-(-1))$, so $h=-1$; $(x-1)$ gives $k=1$.
Y: Each bracket must look like $x$ minus a number; $x+1$ is $x$ minus $-1$.
X: $a=3$ is positive, so the parabola opens upward (a U shape).
S: $x$-intercepts: put $y=0$: $(x+1)(x-1)=0\Rightarrow x=-1$ or $x=1$. Points $(-1,0)$ and $(1,0)$.
W: A product is zero only when one of the factors is zero.
C: f-zero-product
X: Put $y=0$: $3(x+1)(x-1)=0$.
Y: Points on the $x$-axis have $y=0$.
X: Divide by 3: $(x+1)(x-1)=0$.
X: Either $x+1=0\Rightarrow x=-1$, or $x-1=0\Rightarrow x=1$.
Y: If a product is zero, at least one factor is zero.
S: Vertex: midway between the roots, $x=\dfrac{-1+1}{2}=0$, and $y=3(0+1)(0-1)=-3$. Vertex $(0,-3)$.
W: The parabola is symmetric, so its turning point lies exactly halfway between the two roots.
C: u1-parabola-features
X: Midpoint of the roots: $x=\dfrac{-1+1}{2}=\dfrac02=0$.
X: Put $x=0$ into the equation: $y=3(0+1)(0-1)=3(1)(-1)=-3$.
Y: The vertex is a point on the curve, so its $y$ comes from the equation.
X: Vertex $(0,-3)$. Since the parabola opens up, this is the lowest point.
S: $y$-intercept: put $x=0$: $y=3(1)(-1)=-3$, the point $(0,-3)$ (here it is also the vertex). Extra points: $x=\pm2\Rightarrow y=3(3)(1)=9$.
X: $y$-intercept: $x=0$ gives $y=-3$ (already found), the point $(0,-3)$.
X: $x=2$: $y=3(2+1)(2-1)=3\cdot3\cdot1=9$.
X: $x=-2$: $y=3(-2+1)(-2-1)=3(-1)(-3)=9$.
Y: Points at equal distances on either side of the axis $x=0$ have equal heights.
S: Plot these points and join them with a smooth U-shaped curve, symmetric about the line $x=0$.
P: {"x":[-3,3],"y":[-4,10],"step":1,"ystep":2,"fn":[{"f":"3*(x+1)*(x-1)","label":"y = 3(x+1)(x−1)","at":1.75}],"pts":[[-1,0,"(−1, 0)",{"dx":-8}],[1,0,"(1, 0)"],[0,-3,"V(0, −3)"],[2,9,"(2, 9)"],[-2,9,"(−2, 9)"]]}
A: An upward parabola through $(-1,0)$ and $(1,0)$, vertex and $y$-intercept $(0,-3)$, symmetric about $x=0$.

#Q 1.1 1(ii)
Q: Sketch the graph of $f(x)=-2(x-1)(x-2)$ using factorization.
T: u1-quad-factored, u1-parabola-features
S: Compare with $y=a(x-h)(x-k)$: $a=-2,\ h=1,\ k=2$. Since $a<0$ the parabola **opens downward**.
C: u1-quad-factored
X: Match $f(x)=-2(x-1)(x-2)$ with $a(x-h)(x-k)$: $a=-2$, $h=1$, $k=2$.
X: $a=-2<0$, so the parabola opens downward (an upside-down U).
Y: A negative $a$ flips the U over.
S: $x$-intercepts: $(x-1)(x-2)=0\Rightarrow x=1,\ x=2$: points $(1,0)$ and $(2,0)$.
C: f-zero-product
X: Put $f(x)=0$: $-2(x-1)(x-2)=0$, so $(x-1)(x-2)=0$.
X: $x-1=0\Rightarrow x=1$; $\ x-2=0\Rightarrow x=2$.
S: Vertex: $x=\dfrac{1+2}{2}=\dfrac32$, and $f\!\left(\tfrac32\right)=-2\left(\tfrac12\right)\left(-\tfrac12\right)=\tfrac12$. Vertex $\left(\tfrac32,\tfrac12\right)$, the **highest** point.
W: For a downward parabola the vertex is a maximum.
C: u1-parabola-features
X: Axis of symmetry: $x=\dfrac{1+2}{2}=\dfrac32$.
X: $\tfrac32-1=\tfrac12$ and $\tfrac32-2=-\tfrac12$.
Y: Work out each bracket first, then multiply.
X: $f\!\left(\tfrac32\right)=-2\cdot\tfrac12\cdot\left(-\tfrac12\right)=-2\cdot\left(-\tfrac14\right)=\tfrac12$.
X: Vertex $\left(\tfrac32,\tfrac12\right)$, the highest point because the parabola opens down.
S: $y$-intercept: $f(0)=-2(-1)(-2)=-4$, the point $(0,-4)$. By symmetry about $x=\tfrac32$, the point $(3,-4)$ is also on the graph.
W: $x=0$ is $\tfrac32$ to the left of the axis, so its mirror point is $\tfrac32$ to the right, at $x=3$.
X: $f(0)=-2(0-1)(0-2)=-2(-1)(-2)=-2\cdot2=-4$.
Y: $(-1)(-2)=+2$; then multiply by $-2$.
X: Distance from the axis: $\tfrac32-0=\tfrac32$. Mirror point: $x=\tfrac32+\tfrac32=3$.
X: Check: $f(3)=-2(2)(1)=-4$ ✓, so $(3,-4)$ is on the graph.
S: Join the points with a smooth, upside-down U shape.
P: {"x":[-1,4],"y":[-5,2],"step":1,"fn":[{"f":"-2*(x-1)*(x-2)","label":"f(x)","at":2.6}],"pts":[[1,0,"(1, 0)",{"dx":-34,"dy":-8}],[2,0,"(2, 0)"],[1.5,0.5,"V(1.5, 0.5)"],[0,-4,"(0, −4)"],[3,-4,"(3, −4)"]]}
A: A downward parabola through $(1,0)$ and $(2,0)$ with vertex (maximum) $\left(\tfrac32,\tfrac12\right)$ and $y$-intercept $-4$.

#Q 1.1 1(iii)
Q: Sketch the graph of $y=(2x-1)(2x+1)$ using factorization.
T: u1-quad-factored, u1-parabola-features, f-factor
S: Take out the factor 2 from each bracket: $y=2\left(x-\tfrac12\right)\cdot2\left(x+\tfrac12\right)=4\left(x-\tfrac12\right)\left(x+\tfrac12\right)$.
W: To compare with $a(x-h)(x-k)$ the coefficient of $x$ inside each bracket must be 1.
D: $2x-1=2\left(x-\tfrac12\right)$ because $2\cdot\tfrac12=1$. Doing this in both brackets produces $2\times2=4$ in front.
C: f-factor
X: $2x-1=2\left(x-\tfrac12\right)$.
Y: Take 2 out: $2\cdot x=2x$ and $2\cdot\tfrac12=1$.
X: $2x+1=2\left(x+\tfrac12\right)$.
X: $y=2\left(x-\tfrac12\right)\cdot2\left(x+\tfrac12\right)=4\left(x-\tfrac12\right)\left(x+\tfrac12\right)$.
Y: Multiply the two numbers in front: $2\times2=4$.
S: So $a=4>0$ (opens upward), roots $x=\tfrac12$ and $x=-\tfrac12$.
C: u1-quad-factored
X: Compare with $a(x-h)(x-k)$: $a=4$, $h=\tfrac12$, $k=-\tfrac12$.
X: $a=4>0$: opens upward. Roots $x=\tfrac12$ and $x=-\tfrac12$.
S: Vertex: $x=\dfrac{\frac12+(-\frac12)}2=0$, $y=(0-1)(0+1)=-1$. Vertex $(0,-1)$, which is also the $y$-intercept.
C: u1-parabola-features
X: Axis: $x=\dfrac{\tfrac12+\left(-\tfrac12\right)}{2}=\dfrac{0}{2}=0$.
X: $y(0)=(2\cdot0-1)(2\cdot0+1)=(-1)(1)=-1$.
X: Vertex $(0,-1)$; it is on the $y$-axis, so it is also the $y$-intercept.
S: Extra points: $x=\pm1\Rightarrow y=(1)(3)=3$. Draw a narrow U through $\left(-\tfrac12,0\right),(0,-1),\left(\tfrac12,0\right)$ and $(\pm1,3)$.
P: {"x":[-1.5,1.5],"y":[-1.5,4],"step":0.5,"ystep":1,"fn":[{"f":"(2*x-1)*(2*x+1)","label":"y = 4x² − 1","at":0.85}],"pts":[[-0.5,0,"(−½, 0)",{"dx":-40}],[0.5,0,"(½, 0)"],[0,-1,"(0, −1)"]]}
X: $x=1$: $y=(2-1)(2+1)=1\cdot3=3$.
X: $x=-1$: $y=(-2-1)(-2+1)=(-3)(-1)=3$.
Y: Same height on both sides of the axis $x=0$, as symmetry predicts.
X: Expanded, $y=4x^2-1$, a check on all the points: $4(1)^2-1=3$ ✓.
A: $y=4x^2-1$: upward parabola with roots $\pm\tfrac12$ and vertex $(0,-1)$.

#Q 1.1 1(iv)
Q: Sketch the graph of $y=2x^2+x-3$ using factorization.
T: u1-quad-factored, f-factor, u1-parabola-features
S: Factorise by splitting the middle term: $ac=2(-3)=-6$; two numbers with product $-6$ and sum $1$ are $3$ and $-2$.
$$2x^2+3x-2x-3=x(2x+3)-1(2x+3)=(2x+3)(x-1)$$
W: Splitting $x$ into $3x-2x$ lets us group the four terms into two pairs with a common bracket.
C: f-factor
!:
X: In $2x^2+x-3$: $a=2$, $b=1$, $c=-3$, so $ac=2\times(-3)=-6$.
X: Find two numbers with product $-6$ and sum $b=1$: try $3$ and $-2$: $3\times(-2)=-6$ ✓, $3+(-2)=1$ ✓.
X: Split the middle term: $2x^2+3x-2x-3$.
Y: $3x-2x=x$, so nothing has changed; we have only rewritten $x$.
X: Group in pairs: $(2x^2+3x)+(-2x-3)=x(2x+3)-1(2x+3)$.
X: Take out the common bracket: $(2x+3)(x-1)$.
Y: Check by expanding: $2x^2-2x+3x-3=2x^2+x-3$ ✓.
S: Make each bracket monic: $y=2\left(x+\tfrac32\right)(x-1)$. So $a=2>0$ (opens up), roots $x=-\tfrac32$ and $x=1$.
C: u1-quad-factored
X: $2x+3=2\left(x+\tfrac32\right)$, so $y=2\left(x+\tfrac32\right)(x-1)$.
X: $a=2>0$: opens upward.
X: Roots: $x+\tfrac32=0\Rightarrow x=-\tfrac32$; $\ x-1=0\Rightarrow x=1$.
S: Vertex: $x=\dfrac{-\frac32+1}{2}=-\dfrac14$; $\ y=2\left(\tfrac1{16}\right)-\tfrac14-3=\tfrac18-\tfrac14-3=-\tfrac{25}{8}$. Vertex $\left(-\tfrac14,-\tfrac{25}8\right)=(-0.25,-3.125)$.
W: Substitute the vertex $x$ into the original equation; working with fractions is safer than decimals here.
C: u1-parabola-features
X: Axis: $x=\dfrac{-\tfrac32+1}{2}=\dfrac{-\tfrac12}{2}=-\dfrac14$.
X: $x^2=\left(-\tfrac14\right)^2=\tfrac1{16}$, so $2x^2=\tfrac2{16}=\tfrac18$.
X: $y=\tfrac18+\left(-\tfrac14\right)-3=\tfrac18-\tfrac28-\tfrac{24}8=-\tfrac{25}8$.
Y: Write everything over 8 before adding.
X: Vertex $\left(-\tfrac14,-\tfrac{25}8\right)=(-0.25,-3.125)$.
S: $y$-intercept: $y=-3$ at $x=0$. Its mirror point about $x=-\tfrac14$ is $\left(-\tfrac12,-3\right)$. Draw the U through these points.
P: {"x":[-2.5,2],"y":[-4,4],"step":0.5,"ystep":1,"fn":[{"f":"2*x*x+x-3","label":"y = 2x² + x − 3","at":1.25}],"pts":[[-1.5,0,"(−1.5, 0)",{"dx":-58}],[1,0,"(1, 0)"],[-0.25,-3.125,"V(−0.25, −3.125)",{"dy":20}],[0,-3,"(0, −3)"]]}
X: $x=0$: $y=2(0)+0-3=-3$, the point $(0,-3)$.
X: $x=0$ is $\tfrac14$ to the right of the axis $x=-\tfrac14$; its mirror is $\tfrac14$ to the left: $x=-\tfrac12$.
X: Check: $2\left(\tfrac14\right)-\tfrac12-3=\tfrac12-\tfrac12-3=-3$ ✓.
A: $y=(2x+3)(x-1)$: upward parabola, roots $-\tfrac32$ and $1$, vertex $\left(-\tfrac14,-\tfrac{25}8\right)$, $y$-intercept $-3$.

#Q 1.1 1(vi)
Q: Sketch the graph of $y=3(x-1)^2$ using factorization.
T: u1-quad-factored, u1-parabola-features
S: This is $y=a(x-h)(x-k)$ with $h=k=1$ and $a=3>0$: an upward parabola with a **repeated** root $x=1$.
W: When both roots are the same, the graph does not cross the $x$-axis; it only touches it.
C: u1-quad-factored
X: $3(x-1)^2=3(x-1)(x-1)$: the form $a(x-h)(x-k)$ with $a=3$, $h=k=1$.
X: $a=3>0$: opens upward.
X: Both factors give the same root $x=1$: a repeated (double) root.
S: So the graph **touches** the $x$-axis at $(1,0)$, and this point is the vertex (lowest point).
C: u1-parabola-features
X: $y=3(x-1)^2\ge0$ for every $x$, because a square is never negative.
Y: So the graph never goes below the $x$-axis.
X: $y=0$ only at $x=1$, so the lowest point, the vertex, is $(1,0)$ on the axis.
S: $y$-intercept: $y=3(0-1)^2=3$, point $(0,3)$; its mirror point about $x=1$ is $(2,3)$.
X: $x=0$: $y=3(0-1)^2=3(1)=3$.
X: $x=0$ is 1 unit left of the axis $x=1$; the mirror point is 1 unit right, $x=2$: $y=3(1)^2=3$.
S: Draw a U shape resting on the $x$-axis at $(1,0)$ through $(0,3)$ and $(2,3)$.
P: {"x":[-1,3],"y":[-1,7],"step":1,"fn":[{"f":"3*(x-1)**2","label":"y = 3(x−1)²","at":2.3}],"pts":[[1,0,"V(1, 0)"],[0,3,"(0, 3)",{"dx":-44}],[2,3,"(2, 3)"]]}
A: Upward parabola touching the $x$-axis at its vertex $(1,0)$, with $y$-intercept $3$.

#Q 1.1 3
Q: Find an equation of the graph whose $x$-intercepts are $x=-1$ and $x=-2$ and which passes through the point $(-3,2)$.
T: u1-quad-from-graph
S: Roots $-1$ and $-2$ give factors $(x+1)$ and $(x+2)$: $\ y=a(x+1)(x+2)$.
W: A root $x=r$ always corresponds to a factor $(x-r)$; with $r=-1$ that is $(x+1)$.
C: u1-quad-from-graph
X: Root $x=-1$ gives the factor $(x-(-1))=(x+1)$.
X: Root $x=-2$ gives the factor $(x-(-2))=(x+2)$.
X: So $y=a(x+1)(x+2)$ for some number $a$ still to be found.
Y: Many parabolas share these two roots; they differ only in $a$.
S: The point $(-3,2)$ lies on the graph: $2=a(-3+1)(-3+2)=a(-2)(-1)=2a\Rightarrow a=1$.
C: f-linear-eq
X: Put $x=-3$, $y=2$: $2=a(-3+1)(-3+2)$.
X: Brackets: $-3+1=-2$ and $-3+2=-1$, so $2=a(-2)(-1)=2a$.
X: Divide by 2: $a=1$.
S: Therefore $y=(x+1)(x+2)=x^2+3x+2$.
X: $y=1\cdot(x+1)(x+2)$.
X: Expand: $x^2+2x+x+2=x^2+3x+2$.
X: Check with the point: $(-3)^2+3(-3)+2=9-9+2=2$ ✓.
A: $y=(x+1)(x+2)$, i.e. $y=x^2+3x+2$.

#Q 1.1 4
Q: Find an equation of the graph which touches the $x$-axis at $x=-1$ and cuts the $y$-axis at $y=-2$.
T: u1-quad-from-graph, u1-quad-factored
S: "Touches the $x$-axis at $x=-1$" means a repeated root: $y=a(x+1)^2$.
W: Touching (not crossing) the axis is the case $h=k$ of the factored form.
C: u1-quad-factored
X: Touching the axis at $x=-1$ means the root $-1$ is repeated: both factors are $(x+1)$.
X: So $y=a(x+1)(x+1)=a(x+1)^2$.
S: It cuts the $y$-axis at $(0,-2)$: $-2=a(0+1)^2=a\Rightarrow a=-2$.
X: Cutting the $y$-axis at $y=-2$ means the point $(0,-2)$ is on the graph.
X: Substitute: $-2=a(0+1)^2=a\cdot1=a$, so $a=-2$.
S: Hence $y=-2(x+1)^2=-2x^2-4x-2$, a downward parabola with vertex $(-1,0)$.
P: {"x":[-3,1],"y":[-5,1],"step":1,"fn":[{"f":"-2*(x+1)**2","label":"y = −2(x+1)²","at":-2.3}],"pts":[[-1,0,"(−1, 0)"],[0,-2,"(0, −2)"]]}
X: $y=-2(x+1)^2=-2(x^2+2x+1)$.
Y: $(x+1)^2=x^2+2x+1$.
X: $=-2x^2-4x-2$.
X: $a=-2<0$, so it opens downward, with vertex at the touching point $(-1,0)$.
A: $y=-2(x+1)^2$.

#Q 1.1 5
Q: Find an equation of the function whose graph cuts the $x$-axis at $x=-1$ and $x=1$, and whose vertex is at $(0,-2)$.
T: u1-quad-from-graph
S: Roots $\pm1$: $\ y=a(x+1)(x-1)=a(x^2-1)$.
C: u1-quad-from-graph
X: Roots $-1$ and $1$ give factors $(x+1)$ and $(x-1)$: $y=a(x+1)(x-1)$.
X: $(x+1)(x-1)=x^2-1$ (difference of squares), so $y=a(x^2-1)$.
S: The vertex $(0,-2)$ is on the graph: $-2=a(0-1)=-a\Rightarrow a=2$.
W: The vertex is just another point on the curve, so it can be used to find $a$. (Its $x$-coordinate $0$ is indeed midway between $-1$ and $1$, which confirms the data are consistent.)
X: Put $x=0$, $y=-2$: $-2=a(0^2-1)=a(-1)=-a$.
X: Multiply by $-1$: $a=2$.
S: So $y=2(x^2-1)=2x^2-2$.
X: $y=2(x^2-1)=2x^2-2$.
X: Check the vertex: $x=0$ gives $y=-2$ ✓, and $x=\pm1$ give $y=0$ ✓.
A: $y=2x^2-2$.

#Q 1.2 5
Q: Discuss the domain, range and graph of $f(x)=3^x$.
T: u1-exponential
S: **Domain.** $3^x$ is defined for every real number $x$, so the domain is $\R$ (all real numbers).
C: u1-exponential
S: **Values are positive.** For any $x$, $3^x>0$; for example $3^{-2}=\tfrac19$, $3^0=1$, $3^2=9$. So the graph lies above the $x$-axis and has **no $x$-intercept**.
W: A positive base raised to any power stays positive.
C: f-indices
X: Negative power: $3^{-2}=\dfrac1{3^2}=\dfrac19>0$.
X: Zero power: $3^0=1>0$. Positive power: $3^2=9>0$.
X: Every value is positive, so $3^x=0$ has no solution: the graph never meets the $x$-axis.
S: **Range.** As $x$ takes very large negative values, $3^x$ becomes as small a positive number as we like; for large positive $x$ it becomes as large as we like. So every positive value is reached: range $=(0,\infty)$.
X: Large negative $x$: $3^{-10}=\dfrac1{59049}$, very close to 0 but still positive.
X: Large positive $x$: $3^{10}=59049$, as large as we like.
X: The curve is unbroken, so it takes every value in between: range $(0,\infty)$.
S: **Intercept.** $f(0)=3^0=1$: the graph crosses the $y$-axis at $(0,1)$.
S: **Table and sketch.**
| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $3^x$ | $\frac19$ | $\frac13$ | $1$ | $3$ | $9$ |
Plot the points and join them with a smooth curve that stays above the $x$-axis, rising quickly on the right.
P: {"x":[-3,2.5],"y":[-1,10],"step":1,"ystep":2,"fn":[{"f":"3**x","label":"y = 3^x","at":1.75}],"pts":[[-2,0.1111,"(−2, 1/9)",{"dy":-10}],[-1,0.3333,"(−1, 1/3)",{"dy":-12}],[0,1,"(0, 1)"],[1,3,"(1, 3)"],[2,9,"(2, 9)",{"dx":-50}]]}
X: $x=-2$: $3^{-2}=\tfrac19$; $\ x=-1$: $3^{-1}=\tfrac13$.
X: $x=0$: $3^0=1$; $\ x=1$: $3^1=3$; $\ x=2$: $3^2=9$.
X: Each step of 1 to the right multiplies $y$ by 3, so the curve rises faster and faster.
A: Domain $\R$, range $(0,\infty)$, $y$-intercept $(0,1)$, no $x$-intercept; the graph passes through $(-1,\frac13),(0,1),(1,3),(2,9)$.

#Q 1.2 7(i)
Q: Prove the identity $1-\tanh^2x=\sech^2x$.
T: u1-hyp-identities, u1-hyperbolic
S: Start from the master identity $\cosh^2x-\sinh^2x=1$.
W: It is quicker to divide a known identity than to expand exponentials.
C: u1-hyp-identities
X: In exponentials: $\cosh x=\dfrac{e^x+e^{-x}}2$, $\sinh x=\dfrac{e^x-e^{-x}}2$.
X: $\cosh^2x-\sinh^2x=\dfrac{(e^{2x}+2+e^{-2x})-(e^{2x}-2+e^{-2x})}{4}=\dfrac44=1$.
Y: This is the identity we start from; it is proved once and used many times.
S: Divide every term by $\cosh^2x$ (never zero, since $\cosh x\ge1$):
$$\frac{\cosh^2x}{\cosh^2x}-\frac{\sinh^2x}{\cosh^2x}=\frac1{\cosh^2x}$$
X: Divide the left side term by term: $\dfrac{\cosh^2x}{\cosh^2x}=1$.
X: $\dfrac{\sinh^2x}{\cosh^2x}=\left(\dfrac{\sinh x}{\cosh x}\right)^2$.
X: Right side: $\dfrac{1}{\cosh^2x}=\left(\dfrac1{\cosh x}\right)^2$.
S: Use $\dfrac{\sinh x}{\cosh x}=\tanh x$ and $\dfrac{1}{\cosh x}=\sech x$: $\ 1-\tanh^2x=\sech^2x$. $\blacksquare$
C: u1-hyperbolic
X: $\left(\dfrac{\sinh x}{\cosh x}\right)^2=\tanh^2x$.
X: $\left(\dfrac1{\cosh x}\right)^2=\sech^2x$.
X: So $1-\tanh^2x=\sech^2x$.
A: Dividing $\cosh^2x-\sinh^2x=1$ by $\cosh^2x$ gives $1-\tanh^2x=\sech^2x$.
H: Want an exponentials-only proof of the master identity? It is in the topic **Hyperbolic identities**, listed under this question's topics.

#Q 1.2 7(ii)
Q: Prove the identity $\csch^2x=\coth^2x-1$.
T: u1-hyp-identities, u1-hyperbolic
S: Start from $\cosh^2x-\sinh^2x=1$ and divide by $\sinh^2x$ (valid for $x\ne0$):
$$\frac{\cosh^2x}{\sinh^2x}-1=\frac{1}{\sinh^2x}$$
W: $\sinh x=0$ only at $x=0$, which is outside the domain of $\coth$ and $\csch$ anyway.
C: u1-hyp-identities
X: $\dfrac{\cosh^2x}{\sinh^2x}$ stays as it is for now.
X: $\dfrac{\sinh^2x}{\sinh^2x}=1$ and $\dfrac1{\sinh^2x}$ on the right.
S: Since $\dfrac{\cosh x}{\sinh x}=\coth x$ and $\dfrac1{\sinh x}=\csch x$: $\ \coth^2x-1=\csch^2x$. $\blacksquare$
C: u1-hyperbolic
X: $\dfrac{\cosh^2x}{\sinh^2x}=\left(\dfrac{\cosh x}{\sinh x}\right)^2=\coth^2x$.
X: $\dfrac1{\sinh^2x}=\csch^2x$.
X: So $\coth^2x-1=\csch^2x$, which is the identity read from right to left.
A: Dividing $\cosh^2x-\sinh^2x=1$ by $\sinh^2x$ gives $\coth^2x-1=\csch^2x$.

#Q 1.2 7(iii)
Q: Prove the identity $\sinh2x=2\sinh x\cosh x$.
T: u1-hyp-identities, u1-hyperbolic, f-expand
S: Start from the right side and write it in exponentials:
$$2\sinh x\cosh x=2\cdot\frac{e^x-e^{-x}}2\cdot\frac{e^x+e^{-x}}2$$
C: u1-hyperbolic
X: $\sinh x=\dfrac{e^x-e^{-x}}2$ and $\cosh x=\dfrac{e^x+e^{-x}}2$.
X: Product of the numbers in front: $2\cdot\dfrac12\cdot\dfrac12=\dfrac24=\dfrac12$.
X: So $2\sinh x\cosh x=\dfrac12(e^x-e^{-x})(e^x+e^{-x})$.
S: The brackets form a difference of squares: $(e^x-e^{-x})(e^x+e^{-x})=(e^x)^2-(e^{-x})^2=e^{2x}-e^{-2x}$.
W: $(a-b)(a+b)=a^2-b^2$ with $a=e^x,\ b=e^{-x}$, and $(e^x)^2=e^{2x}$.
C: f-expand, f-indices
X: $(e^x)^2=e^{2x}$ and $(e^{-x})^2=e^{-2x}$.
Y: Power of a power: multiply the exponents.
X: So the brackets give $e^{2x}-e^{-2x}$.
S: So $2\sinh x\cosh x=\dfrac{2}{4}\left(e^{2x}-e^{-2x}\right)=\dfrac{e^{2x}-e^{-2x}}{2}=\sinh2x$. $\blacksquare$
W: $\sinh$ of any input $u$ is $\frac{e^u-e^{-u}}2$; here $u=2x$.
X: $2\sinh x\cosh x=\dfrac12\left(e^{2x}-e^{-2x}\right)$.
X: $\sinh u=\dfrac{e^u-e^{-u}}2$ with $u=2x$ is $\dfrac{e^{2x}-e^{-2x}}2$: the same expression.
A: $2\sinh x\cosh x=\frac{e^{2x}-e^{-2x}}2=\sinh2x$.

#Q 1.2 7(iv)
Q: Prove the identity $\cosh2x=\cosh^2x+\sinh^2x$.
T: u1-hyp-identities, u1-hyperbolic, f-expand
S: Expand each square from the right side:
$$\cosh^2x=\frac{e^{2x}+2+e^{-2x}}4,\qquad \sinh^2x=\frac{e^{2x}-2+e^{-2x}}4$$
W: $(e^x\pm e^{-x})^2=e^{2x}\pm2e^xe^{-x}+e^{-2x}$ and $e^xe^{-x}=1$.
C: f-expand
!:
X: $\cosh^2x=\left(\dfrac{e^x+e^{-x}}2\right)^2=\dfrac{(e^x+e^{-x})^2}{4}$.
X: $(e^x+e^{-x})^2=e^{2x}+2e^xe^{-x}+e^{-2x}=e^{2x}+2+e^{-2x}$.
Y: $(a+b)^2=a^2+2ab+b^2$, and $e^xe^{-x}=e^0=1$.
X: In the same way, $(e^x-e^{-x})^2=e^{2x}-2+e^{-2x}$, so $\sinh^2x=\dfrac{e^{2x}-2+e^{-2x}}4$.
S: Add them: the $+2$ and $-2$ cancel: $\cosh^2x+\sinh^2x=\dfrac{2e^{2x}+2e^{-2x}}{4}=\dfrac{e^{2x}+e^{-2x}}2$.
X: Same denominator 4, so add the tops: $(e^{2x}+2+e^{-2x})+(e^{2x}-2+e^{-2x})$.
X: $=2e^{2x}+2e^{-2x}$.
X: Divide by 4: $\dfrac{2(e^{2x}+e^{-2x})}{4}=\dfrac{e^{2x}+e^{-2x}}2$.
S: This is exactly $\cosh(2x)$. Hence $\cosh2x=\cosh^2x+\sinh^2x$. $\blacksquare$
C: u1-hyperbolic
X: $\cosh u=\dfrac{e^u+e^{-u}}2$; with $u=2x$ this is $\dfrac{e^{2x}+e^{-2x}}2$.
A: $\cosh^2x+\sinh^2x=\frac{e^{2x}+e^{-2x}}2=\cosh2x$.

#Q 1.2 8(i)
Q: Prove that $\tanh^{-1}x=\dfrac12\ln\dfrac{1+x}{1-x}$, $\ |x|<1$.
T: u1-inv-hyperbolic, u1-hyperbolic, f-logs
S: Let $y=\tanh^{-1}x$. Then $x=\tanh y=\dfrac{e^y-e^{-y}}{e^y+e^{-y}}$.
C: u1-inv-hyperbolic
X: "$y=\tanh^{-1}x$" means "$y$ is the number whose $\tanh$ is $x$", so $\tanh y=x$.
X: $\tanh y=\dfrac{\sinh y}{\cosh y}=\dfrac{(e^y-e^{-y})/2}{(e^y+e^{-y})/2}=\dfrac{e^y-e^{-y}}{e^y+e^{-y}}$.
Y: The halves cancel.
S: Multiply top and bottom by $e^y$: $\ x=\dfrac{e^{2y}-1}{e^{2y}+1}$.
W: This clears the negative powers, leaving only $e^{2y}$.
C: f-indices
X: Top: $e^y(e^y-e^{-y})=e^{2y}-e^0=e^{2y}-1$.
X: Bottom: $e^y(e^y+e^{-y})=e^{2y}+1$.
X: So $x=\dfrac{e^{2y}-1}{e^{2y}+1}$.
S: Cross-multiply and collect $e^{2y}$: $\ xe^{2y}+x=e^{2y}-1\Rightarrow e^{2y}(1-x)=1+x\Rightarrow e^{2y}=\dfrac{1+x}{1-x}$.
W: Treat $e^{2y}$ as one unknown and solve the linear equation for it.
!:
X: Multiply both sides by $(e^{2y}+1)$: $x(e^{2y}+1)=e^{2y}-1$.
X: Expand: $xe^{2y}+x=e^{2y}-1$.
X: Collect the $e^{2y}$ terms on one side: $1+x=e^{2y}-xe^{2y}=e^{2y}(1-x)$.
X: Divide by $(1-x)$, which is not zero since $|x|<1$: $e^{2y}=\dfrac{1+x}{1-x}$.
S: Take natural logs: $2y=\ln\dfrac{1+x}{1-x}$, so $y=\dfrac12\ln\dfrac{1+x}{1-x}$. $\blacksquare$
W: The condition $|x|<1$ makes $\frac{1+x}{1-x}$ positive, so the logarithm exists.
C: f-logs
X: $\ln\left(e^{2y}\right)=2y$, because $\ln$ undoes $e$.
X: So $2y=\ln\dfrac{1+x}{1-x}$; divide by 2.
A: $\tanh^{-1}x=\frac12\ln\frac{1+x}{1-x}$ for $-1<x<1$.

#Q 1.2 8(ii)
Q: Prove that $\coth^{-1}x=\dfrac12\ln\dfrac{x+1}{x-1}$, $\ |x|>1$.
N: The formula is stated here in the form used in the book's table of inverse hyperbolic functions, $\frac12\ln\frac{x+1}{x-1}$. (Written as $\frac{1+x}{1-x}$ it would be negative for $|x|>1$, so it could not be the argument of a logarithm.)
T: u1-inv-hyperbolic, u1-hyperbolic, f-logs
S: Let $y=\coth^{-1}x$, so $x=\coth y=\dfrac{e^y+e^{-y}}{e^y-e^{-y}}=\dfrac{e^{2y}+1}{e^{2y}-1}$ (multiplying top and bottom by $e^y$).
C: u1-inv-hyperbolic
X: $\coth y=\dfrac{\cosh y}{\sinh y}=\dfrac{e^y+e^{-y}}{e^y-e^{-y}}$.
X: Multiply top and bottom by $e^y$: $\dfrac{e^{2y}+1}{e^{2y}-1}$.
S: Cross-multiply: $xe^{2y}-x=e^{2y}+1\Rightarrow e^{2y}(x-1)=x+1\Rightarrow e^{2y}=\dfrac{x+1}{x-1}$.
!:
X: $x(e^{2y}-1)=e^{2y}+1$.
X: $xe^{2y}-x=e^{2y}+1$.
X: $xe^{2y}-e^{2y}=x+1$, i.e. $e^{2y}(x-1)=x+1$.
X: Divide by $x-1$ (not zero, since $|x|>1$): $e^{2y}=\dfrac{x+1}{x-1}$.
S: Take $\ln$: $y=\dfrac12\ln\dfrac{x+1}{x-1}$. $\blacksquare$ (For $|x|>1$ the fraction is positive, so the log is defined.)
C: f-logs
X: $2y=\ln\dfrac{x+1}{x-1}$, so $y=\dfrac12\ln\dfrac{x+1}{x-1}$.
X: Check the sign: $x=3$ gives $\dfrac{4}{2}=2>0$; $x=-3$ gives $\dfrac{-2}{-4}=\dfrac12>0$.
A: $\coth^{-1}x=\frac12\ln\frac{x+1}{x-1}$ for $|x|>1$.

#Q 1.2 8(iii)
Q: Prove that $\sech^{-1}x=\ln\dfrac{1+\sqrt{1-x^2}}{x}$, $\ 0<x\le1$.
T: u1-inv-hyperbolic, u1-hyperbolic, f-quadratic-formula
S: Let $y=\sech^{-1}x$ (with $y\ge0$). Then $x=\sech y=\dfrac{2}{e^y+e^{-y}}$.
C: u1-inv-hyperbolic
X: $\sech y=\dfrac1{\cosh y}=\dfrac{1}{(e^y+e^{-y})/2}=\dfrac{2}{e^y+e^{-y}}$.
S: Clear fractions and multiply by $e^y$: $\ x e^y+xe^{-y}=2\Rightarrow x\,(e^y)^2-2e^y+x=0$, a quadratic in $e^y$.
W: Multiplying by $e^y$ turns $e^{-y}$ into $1$, so everything is in terms of $u=e^y$: $xu^2-2u+x=0$.
C: f-quadratic-formula
X: $x(e^y+e^{-y})=2$, i.e. $xe^y+xe^{-y}=2$.
X: Multiply every term by $e^y$: $xe^{2y}+x=2e^y$.
Y: $e^{-y}\cdot e^y=1$.
X: Bring all terms to one side: $x(e^y)^2-2e^y+x=0$.
X: With $u=e^y$: $xu^2-2u+x=0$, a quadratic with $a=x$, $b=-2$, $c=x$.
S: Quadratic formula: $e^y=\dfrac{2\pm\sqrt{4-4x^2}}{2x}=\dfrac{1\pm\sqrt{1-x^2}}{x}$.
X: $u=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}=\dfrac{2\pm\sqrt{4-4x^2}}{2x}$.
X: $\sqrt{4-4x^2}=\sqrt{4(1-x^2)}=2\sqrt{1-x^2}$.
X: $u=\dfrac{2\pm2\sqrt{1-x^2}}{2x}=\dfrac{1\pm\sqrt{1-x^2}}{x}$ (divide top and bottom by 2).
S: Choose the sign. The range of $\sech^{-1}$ is $[0,\infty)$, so $y\ge0$ and $e^y\ge1$. The minus root gives $\dfrac{1-\sqrt{1-x^2}}{x}=\dfrac{x}{1+\sqrt{1-x^2}}<1$ (for $0<x<1$), so it is rejected; keep the plus sign.
W: Multiply top and bottom of the minus root by $1+\sqrt{1-x^2}$ to see that it is less than 1.
D: $\dfrac{1-\sqrt{1-x^2}}{x}\cdot\dfrac{1+\sqrt{1-x^2}}{1+\sqrt{1-x^2}}=\dfrac{1-(1-x^2)}{x(1+\sqrt{1-x^2})}=\dfrac{x}{1+\sqrt{1-x^2}}$, and the denominator is bigger than $x$ when $0<x<1$. (At $x=1$ both roots equal 1, so either works.)
!:
X: $y\ge0$ means $e^y\ge e^0=1$.
X: Try $x=0.6$: $\sqrt{1-0.36}=0.8$. Plus root $\dfrac{1.8}{0.6}=3\ge1$ ✓; minus root $\dfrac{0.2}{0.6}=\dfrac13<1$ ✗.
Y: A numerical check that agrees with the general argument.
S: Therefore $e^y=\dfrac{1+\sqrt{1-x^2}}{x}$ and $y=\ln\dfrac{1+\sqrt{1-x^2}}{x}$. $\blacksquare$
C: f-logs
X: $y=\ln(e^y)=\ln\dfrac{1+\sqrt{1-x^2}}{x}$.
A: $\sech^{-1}x=\ln\frac{1+\sqrt{1-x^2}}{x}$, $0<x\le1$.

#Q 1.2 8(iv)
Q: Prove that $\csch^{-1}x=\ln\left(\dfrac1x+\sqrt{\dfrac1{x^2}+1}\right)$, $\ x\ne0$.
T: u1-inv-hyperbolic, u1-hyperbolic, f-quadratic-formula
S: Let $y=\csch^{-1}x$, so $x=\csch y=\dfrac{2}{e^y-e^{-y}}$. Then $xe^y-xe^{-y}=2$, and multiplying by $e^y$: $\ x(e^y)^2-2e^y-x=0$.
C: u1-inv-hyperbolic
X: $\csch y=\dfrac1{\sinh y}=\dfrac{2}{e^y-e^{-y}}$, so $x(e^y-e^{-y})=2$.
X: $xe^y-xe^{-y}=2$; multiply by $e^y$: $xe^{2y}-x=2e^y$.
X: $x(e^y)^2-2e^y-x=0$: a quadratic in $u=e^y$ with $a=x$, $b=-2$, $c=-x$.
S: Quadratic formula in $u=e^y$: $\ e^y=\dfrac{2\pm\sqrt{4+4x^2}}{2x}=\dfrac{1\pm\sqrt{1+x^2}}{x}$.
C: f-quadratic-formula
X: $b^2-4ac=4-4(x)(-x)=4+4x^2$.
X: $\sqrt{4+4x^2}=2\sqrt{1+x^2}$.
X: $u=\dfrac{2\pm2\sqrt{1+x^2}}{2x}=\dfrac{1\pm\sqrt{1+x^2}}x$.
S: Write $\dfrac{\sqrt{1+x^2}}{x}$ using $\dfrac1x$: it equals $+\sqrt{\dfrac1{x^2}+1}$ when $x>0$ and $-\sqrt{\dfrac1{x^2}+1}$ when $x<0$.
W: $\sqrt{x^2}=|x|$, so pulling $x$ inside the root introduces the sign of $x$.
!:
X: $\dfrac{\sqrt{1+x^2}}{x}$: if $x>0$, put $x=\sqrt{x^2}$ under the root: $\sqrt{\dfrac{1+x^2}{x^2}}=\sqrt{\dfrac1{x^2}+1}$.
X: If $x<0$, then $x=-\sqrt{x^2}$, so the same fraction is $-\sqrt{\dfrac1{x^2}+1}$.
S: We need $e^y>0$. For $x>0$ the positive root is $\dfrac1x+\sqrt{\dfrac1{x^2}+1}$ (the plus sign). For $x<0$ the positive root is $\dfrac{1-\sqrt{1+x^2}}{x}$, which is again $\dfrac1x+\sqrt{\dfrac1{x^2}+1}$. So in every case
$$e^y=\frac1x+\sqrt{\frac1{x^2}+1}.$$
D: For $x<0$: $\dfrac{1}{x}-\dfrac{\sqrt{1+x^2}}{x}=\dfrac1x+\dfrac{\sqrt{1+x^2}}{|x|}=\dfrac1x+\sqrt{\dfrac{1+x^2}{x^2}}$, which is positive because $\sqrt{\frac{1}{x^2}+1}>\left|\frac1x\right|$.
X: $x>0$: $\dfrac{1-\sqrt{1+x^2}}{x}<0$ because $\sqrt{1+x^2}>1$; reject it. Keep $\dfrac1x+\sqrt{\dfrac1{x^2}+1}$.
X: $x<0$: $\dfrac{1+\sqrt{1+x^2}}{x}<0$ (positive top, negative bottom); reject it.
X: The other root, $\dfrac{1-\sqrt{1+x^2}}{x}=\dfrac1x-\dfrac{\sqrt{1+x^2}}x=\dfrac1x+\sqrt{\dfrac1{x^2}+1}$ (using the line above for $x<0$).
S: Taking $\ln$: $\ \csch^{-1}x=\ln\left(\dfrac1x+\sqrt{\dfrac1{x^2}+1}\right)$. $\blacksquare$
C: f-logs
X: $y=\ln\left(e^y\right)=\ln\left(\dfrac1x+\sqrt{\dfrac1{x^2}+1}\right)$.
A: $\csch^{-1}x=\ln\left(\frac1x+\sqrt{\frac1{x^2}+1}\right)$ for all $x\ne0$.

#Q 1.3 2(i)
Q: Let $f(x)=\sin^{-1}x$. State the domain and range of $f$ and $f^{-1}$.
T: u9-inverse-trig, f-inverse-fn
S: $f(x)=\sin^{-1}x$ is the inverse of the sine function restricted to $\left[-\frac\pi2,\frac\pi2\right]$, the interval on which sine is one-to-one and takes every value from $-1$ to $1$ exactly once.
C: u9-inverse-trig
X: On all of $\R$, sine repeats: $\sin0=\sin\pi=0$, so it is not one-to-one and has no inverse.
X: On $\left[-\tfrac\pi2,\tfrac\pi2\right]$ sine rises from $-1$ to $1$ and never repeats a value.
X: $\sin^{-1}$ is the inverse of this restricted sine.
S: Domain of $f$: the values that sine can take, $[-1,1]$. Range of $f$: the restricted interval $\left[-\frac\pi2,\frac\pi2\right]$.
X: Domain of $\sin^{-1}$ = outputs of the restricted sine = $[-1,1]$.
X: Range of $\sin^{-1}$ = inputs of the restricted sine = $\left[-\tfrac\pi2,\tfrac\pi2\right]$.
S: The inverse of $f$ is $f^{-1}(x)=\sin x$ on $\left[-\frac\pi2,\frac\pi2\right]$: its domain is $\left[-\frac\pi2,\frac\pi2\right]$ and its range is $[-1,1]$.
W: A function and its inverse swap their domain and range.
C: f-inverse-fn
X: The inverse of an inverse is the original function: $(\sin^{-1})^{-1}=\sin$ (restricted).
X: Its domain is the range of $f$, $\left[-\tfrac\pi2,\tfrac\pi2\right]$; its range is the domain of $f$, $[-1,1]$.
A: $f$: domain $[-1,1]$, range $\left[-\frac\pi2,\frac\pi2\right]$. $\ f^{-1}(x)=\sin x$: domain $\left[-\frac\pi2,\frac\pi2\right]$, range $[-1,1]$.

#Q 1.3 2(ii)
Q: Let $f(x)=\sin^{-1}x$. Sketch the graph of $f$ and show that it is one-to-one using the horizontal line test.
T: u1-inverse-graph, u9-inverse-trig, u9-principal-value
S: Make a table of values for $x$ in the domain $[-1,1]$:
| $x$ | $-1$ | $-\frac12$ | $0$ | $\frac12$ | $1$ |
| --- | --- | --- | --- | --- | --- |
| $\sin^{-1}x$ | $-\frac\pi2\approx-1.57$ | $-\frac\pi6\approx-0.52$ | $0$ | $\frac\pi6\approx0.52$ | $\frac\pi2\approx1.57$ |
W: Each value is the angle in $\left[-\frac\pi2,\frac\pi2\right]$ whose sine is $x$; for example $\sin\frac\pi6=\frac12$.
C: u9-principal-value
X: $\sin\left(-\tfrac\pi2\right)=-1$, so $\sin^{-1}(-1)=-\tfrac\pi2$.
X: $\sin\tfrac\pi6=\tfrac12$, so $\sin^{-1}\tfrac12=\tfrac\pi6\approx0.52$; by symmetry $\sin^{-1}\left(-\tfrac12\right)=-\tfrac\pi6$.
X: $\sin0=0$ and $\sin\tfrac\pi2=1$ give the remaining entries.
S: Plot the points and join them with a smooth curve. It starts at $\left(-1,-\frac\pi2\right)$, passes through the origin and ends at $\left(1,\frac\pi2\right)$. It rises all the way and is steepest near the two ends. Nothing is drawn outside $-1\le x\le1$, because $f$ is not defined there.
C: u9-inverse-trig
S: **Horizontal line test.** Draw horizontal lines $y=k$ across the graph. For every $k$ between $-\frac\pi2$ and $\frac\pi2$ the line meets the curve exactly once; for any other $k$ it does not meet it at all. No horizontal line meets the graph twice, so $f$ is one-to-one.
W: A function is one-to-one exactly when no horizontal line cuts its graph more than once: two different inputs never give the same output.
C: f-functions, u1-inverse-graph
!:
P: {"x":[-2,2],"y":[-2,2],"step":0.5,"fn":[{"f":"asin(x)","dom":[-1,1]}],"lines":[{"h":0.8},{"h":-0.5}],"pts":[[1,1.5708,"(1, π/2)",{"dx":-62,"dy":-6}],[-1,-1.5708,"(−1, −π/2)",{"dx":8,"dy":16}],[0.5,0.5236,"(½, π/6)",{"dx":8,"dy":14}],[0,0,""]],"labels":[[1.15,0.86,"y = k"],[-0.95,0.3,"y = sin⁻¹x",1]],"cap":"Each dashed line $y=k$ meets the curve at most once."}
X: Take any $k$ with $-\tfrac\pi2\le k\le\tfrac\pi2$. The line $y=k$ meets the graph where $\sin^{-1}x=k$, i.e. $x=\sin k$: one point only.
X: If $|k|>\tfrac\pi2$, no $x$ gives $\sin^{-1}x=k$, so the line misses the graph.
X: Never two points, so $f$ passes the horizontal line test.
A: The graph rises smoothly from $\left(-1,-\frac\pi2\right)$ through $(0,0)$ to $\left(1,\frac\pi2\right)$; every horizontal line meets it at most once, so $f(x)=\sin^{-1}x$ is one-to-one.

#Q 1.3 2(iii)
Q: Let $f(x)=\sin^{-1}x$. Draw the graph of $f^{-1}$ and verify that it is the reflection of the graph of $f$ in the line $y=x$.
T: u1-inverse-graph, f-inverse-fn, u9-inverse-trig
S: From part (i), $f^{-1}(x)=\sin x$ on the restricted domain $\left[-\frac\pi2,\frac\pi2\right]$. Table: $\sin\left(-\frac\pi2\right)=-1$, $\sin\left(-\frac\pi6\right)=-\frac12$, $\sin0=0$, $\sin\frac\pi6=\frac12$, $\sin\frac\pi2=1$.
C: f-inverse-fn
X: Swap the rows of the table from part (ii): $x$-values $-\tfrac\pi2,-\tfrac\pi6,0,\tfrac\pi6,\tfrac\pi2$ and $y$-values $-1,-\tfrac12,0,\tfrac12,1$.
S: Plot $y=\sin x$ for $-\frac\pi2\le x\le\frac\pi2$, and draw the line $y=x$ on the same axes, together with the graph of $f$ from part (ii).
S: **Check the reflection.** Reflecting a point in $y=x$ swaps its coordinates: $(a,b)\to(b,a)$. The points $\left(1,\frac\pi2\right)$, $\left(\frac12,\frac\pi6\right)$, $(0,0)$ on $y=\sin^{-1}x$ become $\left(\frac\pi2,1\right)$, $\left(\frac\pi6,\frac12\right)$, $(0,0)$, and these lie on $y=\sin x$. Every point works the same way, because $b=\sin^{-1}a\iff a=\sin b$.
W: The table of $f^{-1}$ is the table of $f$ with its two rows swapped, so the two graphs are mirror images in the line $y=x$.
C: u1-inverse-graph
!:
P: {"x":[-2,2],"y":[-2,2],"step":0.5,"fn":[{"f":"asin(x)","dom":[-1,1]},{"f":"sin(x)","dom":["-pi/2","pi/2"],"col":2},{"f":"x","dash":true,"col":3}],"labels":[[0.12,1.3,"y = sin⁻¹x",1],[1.05,0.6,"y = sin x",2],[1.45,1.95,"y = x",3]],"pts":[[1,1.5708,"(1, π/2)",{"dx":-62,"dy":-6}],[1.5708,1,"(π/2, 1)"],[-1,-1.5708,""],[-1.5708,-1,""]],"cap":"$y=\\sin x$ on $\\left[-\\frac\\pi2,\\frac\\pi2\\right]$ is the mirror image of $y=\\sin^{-1}x$ in the line $y=x$."}
X: Mirror point of $(a,b)$ in $y=x$ is $(b,a)$: the line $y=x$ is the perpendicular bisector of the segment joining them.
X: $\left(\tfrac12,\tfrac\pi6\right)$ on $y=\sin^{-1}x$ $\to$ $\left(\tfrac\pi6,\tfrac12\right)$; check $\sin\tfrac\pi6=\tfrac12$ ✓.
X: In general, $(a,b)$ on $f$ means $b=\sin^{-1}a$, i.e. $\sin b=a$, which says $(b,a)$ is on $y=\sin x$.
A: $f^{-1}(x)=\sin x$ on $\left[-\frac\pi2,\frac\pi2\right]$; each point $(a,b)$ of $y=\sin^{-1}x$ matches the point $(b,a)$ of $y=\sin x$, so the graphs are reflections of each other in $y=x$.

#Q 1.3 4
Q: Given $f(x)=\sqrt x$, find the equation of the function after: (i) a vertical stretch by a factor of 2; (ii) a horizontal shift of 3 units to the right; (iii) applying both (i) and (ii).
T: u1-scale, u1-shift, u1-transform-sequence
S: **(i)** A vertical stretch by 2 multiplies the whole function by 2: $\ y=2\sqrt x$.
C: u1-scale
X: A vertical stretch by factor 2 doubles every height: the point $(x,y)$ moves to $(x,2y)$.
X: So the new rule is $2f(x)=2\sqrt x$.
S: **(ii)** A shift 3 units right replaces $x$ by $x-3$: $\ y=\sqrt{x-3}$ (defined for $x\ge3$).
W: The new graph starts at $x=3$, where the inside of the root becomes 0.
C: u1-shift
X: Shifting right by 3: the new graph at $x$ copies the old graph at $x-3$.
X: New rule $f(x-3)=\sqrt{x-3}$.
X: Check: the old starting point $(0,0)$ moves to $(3,0)$, and $\sqrt{3-3}=0$ ✓.
S: **(iii)** Apply both: stretch gives $2\sqrt x$, then replacing $x$ by $x-3$ gives $\ y=2\sqrt{x-3}$.
W: A vertical stretch and a horizontal shift do not interfere, so the order does not matter here.
C: u1-transform-sequence
P: {"x":[-1,10],"y":[-1,7],"step":1,"fn":[{"f":"sqrt(x)","label":"√x","dom":[0,10],"at":9},{"f":"2*sqrt(x)","label":"2√x","dom":[0,10],"at":7},{"f":"sqrt(x-3)","label":"√(x−3)","dom":[3,10],"at":8.6},{"f":"2*sqrt(x-3)","label":"2√(x−3)","dom":[3,10],"at":8.2}]}
X: Start from $g(x)=2\sqrt x$ (after the stretch).
X: Shift right 3: $g(x-3)=2\sqrt{x-3}$.
X: Other order: $\sqrt{x-3}$ then stretch gives $2\sqrt{x-3}$, the same.
A: (i) $y=2\sqrt x$ (ii) $y=\sqrt{x-3}$ (iii) $y=2\sqrt{x-3}$.

#Q 1.3 6
Q: Given $f(x)=\ln x$, find the transformed function after shifting 1 unit right, vertically compressing by a factor of 2, and then shifting 3 units up.
T: u1-shift, u1-scale, u1-transform-sequence, u1-log-function
S: Shift 1 unit right: replace $x$ by $x-1$: $\ y=\ln(x-1)$.
C: u1-shift
X: Horizontal shift right by 1: $f(x)\to f(x-1)$.
X: $\ln x\to\ln(x-1)$; the new graph is defined for $x>1$, where $x-1>0$.
S: Compress vertically by a factor of 2: multiply the whole function by $\tfrac12$: $\ y=\tfrac12\ln(x-1)$.
W: Compressing by 2 halves every $y$-value.
C: u1-scale
X: Vertical compression by 2: every height is halved, $y\to\tfrac12y$.
X: $\ln(x-1)\to\tfrac12\ln(x-1)$.
S: Shift 3 units up: add 3: $\ y=\tfrac12\ln(x-1)+3$.
X: Up 3: add 3 to every height.
X: $\tfrac12\ln(x-1)\to\tfrac12\ln(x-1)+3$.
S: Using $\tfrac12\ln u=\ln\sqrt u$, this can also be written $y=\ln\sqrt{x-1}+3$, with domain $x>1$.
C: f-logs
P: {"x":[-0.5,10],"y":[-3,5],"step":1,"fn":[{"f":"log(x)","label":"ln x","dom":[0.02,10],"at":8},{"f":"0.5*log(x-1)+3","label":"½ln(x−1) + 3","dom":[1.0004,10],"at":6.5}]}
X: Power rule of logs: $k\ln u=\ln u^k$, so $\tfrac12\ln(x-1)=\ln(x-1)^{1/2}=\ln\sqrt{x-1}$.
A: $y=\frac12\ln(x-1)+3=\ln\sqrt{x-1}+3$, for $x>1$.

#Q 1.3 10
Q: Draw the graph of $f(x)=|x|$ after applying the following transformations in order: shift 7 units right, horizontal compression by a factor of 2, vertical shift 6 units down, vertical compression by a factor of 2.
T: u1-modulus, u1-transform-sequence, u1-shift, u1-scale
S: Shift 7 right ($x\to x-7$): $\ y=|x-7|$.
C: u1-shift
X: Right 7: replace $x$ by $x-7$ in $|x|$.
X: $|x|\to|x-7|$; the corner moves from $(0,0)$ to $(7,0)$.
S: Horizontal compression by 2 ($x\to2x$): $\ y=|2x-7|$.
W: Replace every $x$ in the *current* formula by $2x$; the $-7$ is not doubled.
C: u1-transform-sequence
!:
X: Current formula: $|x-7|$. Replace each $x$ by $2x$: $|2x-7|$.
X: Not $|2(x-7)|=|2x-14|$: that would compress first and then shift.
X: The corner is now where $2x-7=0$, at $x=\tfrac72$: its distance from the $y$-axis has halved.
S: Shift 6 down: $\ y=|2x-7|-6$.
X: Subtract 6 from the whole output: $|2x-7|-6$. The corner moves to $\left(\tfrac72,-6\right)$.
S: Vertical compression by 2 (multiply the whole expression by $\tfrac12$): $\ g(x)=\tfrac12\big(|2x-7|-6\big)=\tfrac12|2x-7|-3$.
W: The compression acts on everything built so far, including the $-6$.
C: u1-scale
X: Multiply the whole of $|2x-7|-6$ by $\tfrac12$.
X: $\tfrac12|2x-7|-\tfrac12\cdot6=\tfrac12|2x-7|-3$.
X: The corner $\left(\tfrac72,-6\right)$ becomes $\left(\tfrac72,-3\right)$.
S: Key points for the sketch: corner where $2x-7=0$, i.e. $\left(\tfrac72,-3\right)$; $x$-intercepts from $\tfrac12|2x-7|=3\Rightarrow 2x-7=\pm6\Rightarrow x=\tfrac{13}2$ or $\tfrac12$; $y$-intercept $g(0)=\tfrac72-3=\tfrac12$. The arms have slopes $\pm1$.
C: u1-modulus
P: {"x":[-2,9],"y":[-4,6],"step":1,"fn":[{"f":"abs(x)","label":"|x|","dash":true,"at":-1.6},{"f":"0.5*abs(2*x-7)-3","label":"g(x) = ½|2x−7| − 3","at":7.4,"col":2}],"pts":[[3.5,-3,"(3.5, −3)"],[0.5,0,"(0.5, 0)"],[6.5,0,"(6.5, 0)"],[0,0.5,"(0, 0.5)",{"dx":-52}]]}
X: Corner: $2x-7=0\Rightarrow x=\tfrac72$, and $g\left(\tfrac72\right)=0-3=-3$.
X: $x$-intercepts: $\tfrac12|2x-7|-3=0\Rightarrow|2x-7|=6$.
X: $2x-7=6\Rightarrow x=\tfrac{13}2$; $\ 2x-7=-6\Rightarrow x=\tfrac12$.
X: $y$-intercept: $g(0)=\tfrac12|-7|-3=\tfrac72-3=\tfrac12$.
X: Slopes: for $x>\tfrac72$, $g(x)=\tfrac12(2x-7)-3=x-\tfrac{13}2$, slope 1; on the left the slope is $-1$.
A: $g(x)=\frac12|2x-7|-3$: a V with corner $(3.5,-3)$, $x$-intercepts $0.5$ and $6.5$, $y$-intercept $0.5$.

#Q 1.4 1(i)
Q: Solve the equation $\log(3x-2)=\log(x^2-5x+6)$.
T: u1-log-eq, f-quadratic-formula, f-inequalities
S: **Domain:** $3x-2>0\Rightarrow x>\tfrac23$, and $x^2-5x+6=(x-2)(x-3)>0\Rightarrow x<2$ or $x>3$.
W: A logarithm is only defined for positive arguments, so these conditions must hold for any answer.
C: u1-log-function, f-inequalities
X: $3x-2>0\Rightarrow 3x>2\Rightarrow x>\tfrac23$.
X: $x^2-5x+6$: numbers with product 6 and sum $-5$ are $-2,-3$, so $x^2-5x+6=(x-2)(x-3)$.
X: $(x-2)(x-3)>0$ when both factors have the same sign: $x<2$ or $x>3$.
X: Both conditions: $\tfrac23<x<2$ or $x>3$.
S: Since $\log$ is one-to-one, equal logs mean equal arguments: $\ x^2-5x+6=3x-2\Rightarrow x^2-8x+8=0$.
C: u1-log-eq
X: $\log A=\log B\Rightarrow A=B$ (for positive $A,B$).
X: $x^2-5x+6=3x-2$.
X: Move everything to the left: $x^2-5x-3x+6+2=0$, i.e. $x^2-8x+8=0$.
S: Quadratic formula: $x=\dfrac{8\pm\sqrt{64-32}}{2}=\dfrac{8\pm4\sqrt2}{2}=4\pm2\sqrt2$.
C: f-quadratic-formula, f-surds
X: $a=1$, $b=-8$, $c=8$: $b^2-4ac=64-32=32$.
X: $\sqrt{32}=\sqrt{16\cdot2}=4\sqrt2$.
X: $x=\dfrac{8\pm4\sqrt2}{2}=4\pm2\sqrt2$.
S: Check: $4+2\sqrt2\approx6.83$ satisfies $x>3$ ✓. $4-2\sqrt2\approx1.17$ satisfies $\tfrac23<x<2$ ✓. Both are valid.
W: Always test each root against the domain found in step 1.
X: $2\sqrt2\approx2.83$, so the roots are about $6.83$ and $1.17$.
X: $6.83>3$ ✓ and $\tfrac23<1.17<2$ ✓.
X: Check $x\approx1.17$: $3x-2\approx1.51>0$ and $(x-2)(x-3)\approx(-0.83)(-1.83)\approx1.51>0$, equal as expected ✓.
A: $S=\{4-2\sqrt2,\ 4+2\sqrt2\}$.

#Q 1.4 1(ii)
Q: Solve the equation $\ln(x^2-1)=\ln(3x-2)$.
T: u1-log-eq, f-quadratic-formula
S: **Domain:** $x^2-1>0\Rightarrow |x|>1$, and $3x-2>0\Rightarrow x>\tfrac23$. Together: $x>1$.
C: u1-log-function
X: $x^2-1>0\Rightarrow x^2>1\Rightarrow x<-1$ or $x>1$.
X: $3x-2>0\Rightarrow x>\tfrac23$.
X: Both together: $x>1$ (the part $x<-1$ fails the second condition).
S: Equate the arguments: $x^2-1=3x-2\Rightarrow x^2-3x+1=0$.
C: u1-log-eq
X: $\ln A=\ln B\Rightarrow A=B$: $x^2-1=3x-2$.
X: $x^2-3x-1+2=0\Rightarrow x^2-3x+1=0$.
S: $x=\dfrac{3\pm\sqrt{9-4}}{2}=\dfrac{3\pm\sqrt5}{2}$, i.e. $x\approx2.618$ or $x\approx0.382$.
C: f-quadratic-formula
X: $a=1,\ b=-3,\ c=1$: $b^2-4ac=9-4=5$.
X: $x=\dfrac{3\pm\sqrt5}{2}$; $\sqrt5\approx2.236$ gives $2.618$ and $0.382$.
S: Only $\dfrac{3+\sqrt5}2$ satisfies $x>1$; reject $\dfrac{3-\sqrt5}2$ (it makes $x^2-1$ negative).
X: $2.618>1$ ✓. $0.382<1$ ✗: there $x^2-1\approx-0.85<0$, and $\ln$ of a negative number does not exist.
A: $S=\left\{\dfrac{3+\sqrt5}{2}\right\}$.

#Q 1.4 1(iv)
Q: Solve the equation $3^{x+1}-2\cdot9^x+9=0$.
T: u1-exp-eq, f-factor
S: Rewrite in terms of $3^x$: $3^{x+1}=3\cdot3^x$ and $9^x=(3^2)^x=(3^x)^2$.
C: f-indices
X: $3^{x+1}=3^x\cdot3^1=3\cdot3^x$.
Y: $a^{m+n}=a^m\cdot a^n$.
X: $9^x=(3^2)^x=3^{2x}=(3^x)^2$.
Y: $(a^m)^n=a^{mn}$.
S: Let $u=3^x\ (u>0)$: $\ 3u-2u^2+9=0\Rightarrow 2u^2-3u-9=0$.
W: Multiplying by $-1$ makes the leading coefficient positive, which is easier to factorise.
C: u1-exp-eq
X: Substitute: $3u-2u^2+9=0$.
X: Multiply by $-1$ and reorder: $2u^2-3u-9=0$.
X: $u=3^x$ is always positive, so only $u>0$ can be used.
S: Factorise (product $-18$, sum $-3$: $-6$ and $3$): $(2u+3)(u-3)=0\Rightarrow u=3$ or $u=-\tfrac32$.
C: f-factor
X: $ac=2(-9)=-18$; numbers with product $-18$ and sum $-3$: $-6$ and $3$.
X: $2u^2-6u+3u-9=2u(u-3)+3(u-3)=(2u+3)(u-3)$.
X: $(2u+3)(u-3)=0\Rightarrow u=-\tfrac32$ or $u=3$.
S: $u=3^x$ can never be negative, so reject $u=-\tfrac32$. Then $3^x=3=3^1\Rightarrow x=1$.
W: The exponential function is one-to-one, so equal powers of 3 have equal exponents.
C: u1-exponential
X: $u=-\tfrac32<0$ is impossible for $3^x$.
X: $3^x=3=3^1\Rightarrow x=1$.
X: Check: $3^2-2\cdot9+9=9-18+9=0$ ✓.
A: $x=1$.

#Q 1.4 1(vi)
Q: Solve the equation $2^x+2^{-x}=5$.
T: u1-exp-eq, f-quadratic-formula
S: Let $u=2^x>0$, so $2^{-x}=\dfrac1u$: $\ u+\dfrac1u=5$.
C: u1-exp-eq
X: $2^{-x}=\dfrac1{2^x}=\dfrac1u$.
X: The equation becomes $u+\dfrac1u=5$.
S: Multiply by $u$: $u^2-5u+1=0\Rightarrow u=\dfrac{5\pm\sqrt{21}}{2}$.
C: f-quadratic-formula
X: $u\cdot u+u\cdot\dfrac1u=5u\Rightarrow u^2+1=5u$.
X: $u^2-5u+1=0$; $b^2-4ac=25-4=21$.
X: $u=\dfrac{5\pm\sqrt{21}}2$.
S: Both values are positive ($\sqrt{21}\approx4.58<5$), so both are allowed: $2^x=\dfrac{5\pm\sqrt{21}}2$.
X: $\sqrt{21}\approx4.583$: $u\approx\dfrac{9.583}{2}=4.791$ or $u\approx\dfrac{0.417}2=0.209$.
X: Both are positive, so both can equal $2^x$.
S: Take $\log_2$: $\ x=\log_2\dfrac{5+\sqrt{21}}2\approx2.26$ or $x=\log_2\dfrac{5-\sqrt{21}}2\approx-2.26$.
W: The two answers are negatives of each other, because the equation does not change when $x$ is replaced by $-x$.
C: f-logs
X: $2^x=4.791\Rightarrow x=\log_24.791=\dfrac{\ln4.791}{\ln2}\approx\dfrac{1.567}{0.693}\approx2.26$.
Y: Change of base: $\log_2a=\dfrac{\ln a}{\ln2}$.
X: $2^x=0.209\Rightarrow x=\dfrac{\ln0.209}{\ln2}\approx\dfrac{-1.567}{0.693}\approx-2.26$.
X: The two values of $u$ multiply to 1 (product of roots $=\tfrac ca=1$), which is why the logs are negatives of each other.
A: $S=\left\{\log_2\dfrac{5+\sqrt{21}}2,\ \log_2\dfrac{5-\sqrt{21}}2\right\}\approx\{2.26,\,-2.26\}$.

#Q 1.4 2(i)
Q: Solve the inequality (if a solution exists): $2^x+2^{1-x}\le3$.
T: u1-exp-log-ineq, u1-exp-eq, f-inequalities
S: Let $u=2^x>0$; then $2^{1-x}=\dfrac2{u}$: $\ u+\dfrac2u\le3$.
C: u1-exp-eq
X: $2^{1-x}=2^1\cdot2^{-x}=\dfrac{2}{2^x}=\dfrac2u$.
X: The inequality is $u+\dfrac2u\le3$.
S: Multiply by $u$ (positive, so the sign stays): $u^2-3u+2\le0\Rightarrow (u-1)(u-2)\le0$.
W: Multiplying an inequality by a positive quantity keeps its direction.
C: f-inequalities
!:
X: Multiply by $u>0$: $u^2+2\le3u$.
X: $u^2-3u+2\le0$.
X: Factorise: numbers with product 2 and sum $-3$ are $-1,-2$: $(u-1)(u-2)\le0$.
S: A product of two factors is $\le0$ between its roots: $1\le u\le2$.
C: f-inequalities
X: Test a value between the roots: $u=1.5$ gives $(0.5)(-0.5)<0$ ✓.
X: Outside, e.g. $u=3$: $(2)(1)>0$ ✗. At $u=1$ and $u=2$ the product is $0$, allowed by "$\le$".
X: So $1\le u\le2$.
S: Back to $x$: $1\le2^x\le2\Rightarrow 2^0\le2^x\le2^1\Rightarrow 0\le x\le1$ (base $2>1$ keeps the order).
C: u1-exp-log-ineq
X: $1\le2^x\le2$ means $2^0\le2^x\le2^1$.
X: $2^x$ increases with $x$, so the exponents keep the same order: $0\le x\le1$.
A: $S=[0,1]$.

#Q 1.4 2(ii)
Q: Solve the inequality (if a solution exists): $2^x\ge\log_216$.
T: u1-exp-log-ineq, f-logs
S: Evaluate the right side: $\log_216=4$ because $2^4=16$.
C: f-logs
X: $\log_216=y$ means $2^y=16$.
X: $16=2\cdot2\cdot2\cdot2=2^4$, so $y=4$.
S: So $2^x\ge4=2^2$. The base $2>1$, so the inequality keeps its direction: $x\ge2$.
C: u1-exp-log-ineq
X: $2^x\ge2^2$.
X: Base $2>1$: a bigger power of 2 has a bigger exponent, so $x\ge2$.
A: $S=[2,\infty)$.

#Q 1.4 2(iii)
Q: Solve the inequality (if a solution exists): $\log_2(x-1)\ge\log_2(5-x)$.
T: u1-exp-log-ineq, u1-log-function
S: **Domain:** $x-1>0$ and $5-x>0$, i.e. $1<x<5$.
C: u1-log-function
X: $x-1>0\Rightarrow x>1$; $\ 5-x>0\Rightarrow x<5$.
X: Together: $1<x<5$.
S: Base $2>1$: compare arguments in the same direction: $x-1\ge5-x\Rightarrow 2x\ge6\Rightarrow x\ge3$.
C: u1-exp-log-ineq
X: Base $2>1$, so $\log_2A\ge\log_2B\iff A\ge B$.
X: $x-1\ge5-x$.
X: Add $x$ and add $1$ to both sides: $2x\ge6$, so $x\ge3$.
S: Intersect with the domain: $3\le x<5$.
W: $x=5$ is excluded because $\log_2(5-x)$ would be $\log_20$, which is undefined.
X: $x\ge3$ and $1<x<5$ overlap in $3\le x<5$.
A: $S=[3,5)$.

#Q 1.4 2(iv)
Q: Solve the inequality (if a solution exists): $\log_{1/3}(x^2-4x+3)>\log_{1/3}(2x-1)$.
T: u1-exp-log-ineq, f-inequalities, f-quadratic-formula
S: **Domain:** $x^2-4x+3=(x-1)(x-3)>0\Rightarrow x<1$ or $x>3$; and $2x-1>0\Rightarrow x>\tfrac12$. So $\tfrac12<x<1$ or $x>3$.
C: u1-log-function, f-inequalities
X: $x^2-4x+3=(x-1)(x-3)$ (product 3, sum $-4$: $-1,-3$).
X: $(x-1)(x-3)>0\Rightarrow x<1$ or $x>3$.
X: $2x-1>0\Rightarrow x>\tfrac12$.
X: Overlap: $\tfrac12<x<1$ or $x>3$.
S: The base $\tfrac13$ is between 0 and 1, so **reverse** the inequality when comparing arguments: $\ x^2-4x+3<2x-1$.
W: For a base less than 1, a larger argument gives a smaller logarithm.
C: u1-exp-log-ineq
!:
X: Example: $\log_{1/3}9=-2$ and $\log_{1/3}3=-1$; the bigger number has the smaller log.
X: So $\log_{1/3}A>\log_{1/3}B\iff A<B$.
X: Here: $x^2-4x+3<2x-1$.
S: $x^2-6x+4<0$. Roots $x=3\pm\sqrt5$ (about $0.764$ and $5.236$), so $3-\sqrt5<x<3+\sqrt5$.
C: f-quadratic-formula, f-inequalities
X: $x^2-4x-2x+3+1<0\Rightarrow x^2-6x+4<0$.
X: Roots: $x=\dfrac{6\pm\sqrt{36-16}}2=\dfrac{6\pm\sqrt{20}}2=\dfrac{6\pm2\sqrt5}2=3\pm\sqrt5$.
X: The parabola opens upward, so it is negative between its roots: $3-\sqrt5<x<3+\sqrt5$.
S: Intersect with the domain: $\left(3-\sqrt5,\ 1\right)\cup\left(3,\ 3+\sqrt5\right)$.
W: $3-\sqrt5\approx0.764$ is larger than $\tfrac12$, so it becomes the left end of the first piece.
D: Check a value: $x=0.6$ is in the domain but $0.6^2-6(0.6)+4=0.76>0$, so it does **not** satisfy the inequality. That is why the answer starts at $3-\sqrt5$, not at $\tfrac12$.
X: $3-\sqrt5\approx0.764$ and $3+\sqrt5\approx5.236$.
X: Domain piece $\tfrac12<x<1$ meets $(0.764,5.236)$ in $(0.764,1)$.
X: Domain piece $x>3$ meets it in $(3,5.236)$.
A: $S=\left(3-\sqrt5,\,1\right)\cup\left(3,\,3+\sqrt5\right)$.

#Q 1.5 1
Q: A population is given by $N=300e^{0.02t}$, where $t$ is measured in hours. Find the time when the population becomes 600.
T: u1-growth-decay, f-logs
S: Put $N=600$: $\ 600=300e^{0.02t}\Rightarrow e^{0.02t}=2$.
C: u1-growth-decay
X: $600=300e^{0.02t}$.
X: Divide both sides by 300: $e^{0.02t}=\dfrac{600}{300}=2$.
S: Take natural logs: $0.02t=\ln2$.
C: f-logs
X: $\ln\left(e^{0.02t}\right)=\ln2$.
X: $\ln e^{u}=u$, so $0.02t=\ln2$.
S: $t=\dfrac{\ln2}{0.02}=\dfrac{0.6931}{0.02}\approx34.66$ hours.
X: $\ln2\approx0.6931$.
X: $t=\dfrac{0.6931}{0.02}=34.66$.
Y: Dividing by $0.02$ is the same as multiplying by 50.
A: $t\approx34.7$ hours (the doubling time).

#Q 1.5 2
Q: A culture grows according to $N=150e^{kt}$, where $t$ is in hours. After 10 hours the population becomes 250. Find the growth constant $k$.
T: u1-growth-decay, f-logs
S: Substitute $t=10,\ N=250$: $\ 250=150e^{10k}\Rightarrow e^{10k}=\dfrac{250}{150}=\dfrac53$.
C: u1-growth-decay
X: $250=150e^{k\cdot10}$.
X: Divide by 150: $e^{10k}=\dfrac{250}{150}=\dfrac{5}{3}\approx1.6667$.
S: Take $\ln$: $10k=\ln\dfrac53\approx0.5108$, so $k\approx0.0511$ per hour.
C: f-logs
X: $10k=\ln\dfrac53=\ln5-\ln3\approx1.6094-1.0986=0.5108$.
X: $k=\dfrac{0.5108}{10}=0.05108\approx0.0511$.
A: $k=\frac{1}{10}\ln\frac53\approx0.0511$.

#Q 1.5 3
Q: A radioactive substance decays as $N=800e^{-0.05t}$, where $t$ is in hours. Find the time when the amount reduces to 200.
T: u1-growth-decay, f-logs
S: $200=800e^{-0.05t}\Rightarrow e^{-0.05t}=\dfrac14$.
C: u1-growth-decay
X: Divide by 800: $e^{-0.05t}=\dfrac{200}{800}=\dfrac14$.
S: $\ln$ of both sides: $-0.05t=\ln\tfrac14=-\ln4$.
C: f-logs
X: $-0.05t=\ln\tfrac14$.
X: $\ln\tfrac14=\ln1-\ln4=0-\ln4=-\ln4$.
S: $t=\dfrac{\ln4}{0.05}=\dfrac{1.3863}{0.05}\approx27.73$ hours.
X: $-0.05t=-\ln4\Rightarrow 0.05t=\ln4$.
X: $\ln4=2\ln2\approx1.3863$, so $t=\dfrac{1.3863}{0.05}=27.73$.
A: $t\approx27.73$ hours.

#Q 1.5 5
Q: A sound has intensity $I=10^{-6}\ \text{W/m}^2$ and reference intensity $I_0=10^{-12}\ \text{W/m}^2$. Find the sound level in decibels.
T: u1-decibel, f-logs
S: $L=10\log\dfrac{I}{I_0}=10\log\dfrac{10^{-6}}{10^{-12}}$.
C: u1-decibel
X: $I=10^{-6}$ and $I_0=10^{-12}$ go into $L=10\log\dfrac{I}{I_0}$.
S: $\dfrac{10^{-6}}{10^{-12}}=10^{-6-(-12)}=10^6$, so $L=10\log10^6=10\times6=60$ dB.
C: f-indices, f-logs
X: Dividing powers of 10: subtract the exponents, $-6-(-12)=-6+12=6$.
X: $\log10^6=6$, because $\log$ is base 10.
X: $L=10\times6=60$ dB.
A: $L=60$ dB.

#Q 1.5 6
Q: A sound has level $L=80$ dB and $I_0=10^{-12}\ \text{W/m}^2$. Find the intensity $I$.
T: u1-decibel, f-logs
S: $80=10\log\dfrac{I}{10^{-12}}\Rightarrow\log\dfrac{I}{10^{-12}}=8$.
C: u1-decibel
X: $80=10\log\dfrac{I}{10^{-12}}$.
X: Divide by 10: $8=\log\dfrac{I}{10^{-12}}$.
S: Undo the log (base 10): $\dfrac{I}{10^{-12}}=10^8\Rightarrow I=10^8\times10^{-12}=10^{-4}\ \text{W/m}^2$.
C: f-logs, f-indices
X: $\log N=8$ means $N=10^8$, so $\dfrac{I}{10^{-12}}=10^8$.
X: Multiply by $10^{-12}$: $I=10^{8}\cdot10^{-12}=10^{8-12}=10^{-4}$.
A: $I=10^{-4}\ \text{W/m}^2$.

#Q 1.5 9
Q: A sum of Rs. 4000 is invested at 6% per annum, compounded annually, for 3 years. Find the final amount.
T: u1-compound-interest
S: Annual compounding: $A=P(1+r)^t$ with $P=4000,\ r=0.06,\ t=3$.
C: u1-compound-interest
X: Rate $6\%=\dfrac{6}{100}=0.06$, so the yearly multiplier is $1+0.06=1.06$.
S: $A=4000(1.06)^3=4000\times1.191016=4764.06$.
X: $1.06^2=1.1236$.
X: $1.06^3=1.1236\times1.06=1.191016$.
X: $A=4000\times1.191016=4764.064\approx4764.06$.
A: Rs. 4764.06.

#Q 1.5 10
Q: A sum of Rs. 5000 becomes Rs. 6324.48 when invested at 8% per annum, compounded annually. Find the time $t$.
T: u1-compound-interest, f-logs
S: $6324.48=5000(1.08)^t\Rightarrow(1.08)^t=\dfrac{6324.48}{5000}=1.264896$.
C: u1-compound-interest
X: $(1.08)^t=\dfrac{6324.48}{5000}$; dividing by 5000 is dividing by 1000 then by 5: $6.32448\div5=1.264896$.
S: Take logs: $t\ln1.08=\ln1.264896\Rightarrow t=\dfrac{\ln1.264896}{\ln1.08}=\dfrac{0.23500}{0.07696}\approx3.05$.
C: f-logs
X: $\ln\left(1.08^t\right)=t\ln1.08$ (power rule of logs).
X: $\ln1.264896\approx0.23500$ and $\ln1.08\approx0.07696$.
X: $t=\dfrac{0.23500}{0.07696}\approx3.05$.
S: So the time is about 3 years. (Check: after exactly 3 years the amount is $5000(1.08)^3=$ Rs. 6298.56, just below the given value, which is why $t$ comes out slightly above 3.)
X: $1.08^3=1.08\times1.08\times1.08=1.1664\times1.08=1.259712$.
X: $5000\times1.259712=6298.56$, a little less than $6324.48$, so $t$ is a little more than 3.
A: $t\approx3.05$, i.e. about 3 years.
`);

M12.addMCQs(1, String.raw`
#M
c: u1-quad-factored
Q: The graph of $y=a(x-h)(x-k)$ with $a<0$
O: opens upward
O*: opens downward
O: is a straight line
O: does not meet the $x$-axis
E: The sign of $a$ decides the direction: $a<0$ gives an upside-down U.

#M
c: u1-quad-factored
Q: The $x$-intercepts of $y=2(x-1)(x-3)$ are
O*: $1$ and $3$
O: $-1$ and $-3$
O: $2$ and $6$
O: $1$ and $-3$
E: Put $y=0$: $x-1=0$ or $x-3=0$.

#M
c: u1-quad-factored
Q: The $x$-coordinate of the vertex of $y=a(x-h)(x-k)$ is
O: $h+k$
O*: $\dfrac{h+k}{2}$
O: $hk$
O: $\dfrac{h-k}{2}$
E: The vertex lies midway between the roots because the parabola is symmetric.

#M
c: u1-quad-factored
Q: The graph of $y=2(x+4)^2$ meets the $x$-axis at
O: two points
O*: exactly one point, where it touches the axis
O: no point
O: the origin
E: A repeated root means the parabola touches the axis at $(-4,0)$, its vertex.

#M
c: u1-exponential
Q: The graph of $y=a^x\ (a>0,\ a\ne1)$ always passes through
O: $(1,0)$
O*: $(0,1)$
O: $(0,a)$
O: $(0,0)$
E: $a^0=1$ for every allowed base.

#M
c: u1-exponential
Q: The range of $f(x)=5^x$ is
O: $\R$
O: $[0,\infty)$
O*: $(0,\infty)$
O: $(1,\infty)$
E: $5^x$ is always positive and takes every positive value.

#M
c: u1-hyp-identities
Q: $\cosh^2x-\sinh^2x$ equals
O: $0$
O*: $1$
O: $\cosh2x$
O: $-1$
E: The master hyperbolic identity; compare $\cos^2x+\sin^2x=1$.

#M
c: u1-hyperbolic
Q: The range of $\cosh x$ is
O: $\R$
O: $(-1,1)$
O*: $[1,\infty)$
O: $(0,1]$
E: $\cosh x=\frac{e^x+e^{-x}}2\ge1$, with the minimum $1$ at $x=0$.

#M
c: u1-hyperbolic
Q: The range of $\tanh x$ is
O*: $(-1,1)$
O: $[1,\infty)$
O: $\R$
O: $(0,1]$
E: $\tanh x=\frac{e^{2x}-1}{e^{2x}+1}$ always lies strictly between $-1$ and $1$.

#M
c: u1-inv-hyperbolic
Q: $\sinh^{-1}x$ equals
O: $\ln\big(x+\sqrt{x^2-1}\big)$
O*: $\ln\big(x+\sqrt{x^2+1}\big)$
O: $\tfrac12\ln\dfrac{1+x}{1-x}$
O: $\ln\big(x-\sqrt{x^2+1}\big)$
E: Solve $x=\sinh y$ as a quadratic in $e^y$ and keep the positive root.

#M
c: u1-inv-hyperbolic
Q: The domain of $\cosh^{-1}x$ is
O: $\R$
O: $(-1,1)$
O*: $[1,\infty)$
O: $(0,1]$
E: The domain of an inverse is the range of the original function: $\cosh x\ge1$.

#M
c: u1-shift
Q: The graph of $y=f(x-3)$ is the graph of $y=f(x)$ shifted
O: 3 units left
O*: 3 units right
O: 3 units up
O: 3 units down
E: Replacing $x$ by $x-3$ moves the graph to the right.

#M
c: u1-scale
Q: The graph of $y=f(2x)$ is obtained from $y=f(x)$ by
O: a vertical stretch by 2
O: a horizontal stretch by 2
O*: a horizontal compression by a factor of 2
O: a vertical compression by 2
E: Multiplying $x$ by 2 squeezes the graph towards the $y$-axis.

#M
c: u1-scale
Q: A vertical compression of $y=f(x)$ by a factor of 2 gives
O: $y=2f(x)$
O*: $y=\tfrac12f(x)$
O: $y=f(2x)$
O: $y=f\left(\tfrac x2\right)$
E: Every $y$-value is halved.

#M
c: u1-exp-eq
Q: The solution of $4^{x-1}=8$ is
O: $x=2$
O*: $x=\tfrac52$
O: $x=3$
O: $x=\tfrac32$
E: $2^{2x-2}=2^3\Rightarrow2x-2=3\Rightarrow x=\tfrac52$.

#M
c: u1-log-eq
Q: The domain condition for $\log(x-3)$ is
O: $x\ge3$
O*: $x>3$
O: $x\ne3$
O: $x<3$
E: The argument of a logarithm must be strictly positive.

#M
c: u1-exp-log-ineq
Q: If $\log_{1/2}P>\log_{1/2}Q$ (with $P,Q>0$), then
O: $P>Q$
O*: $P<Q$
O: $P=Q$
O: $P=2Q$
E: For a base between 0 and 1 the inequality reverses.

#M
c: u1-decibel
Q: If $I=100\,I_0$, the sound level $L=10\log\frac{I}{I_0}$ is
O: 10 dB
O*: 20 dB
O: 100 dB
O: 2 dB
E: $10\log100=10\times2=20$.

#M
c: u1-compound-interest
Q: Rs 1000 invested at $10\%$ per annum, compounded annually, amounts after 2 years to
O: Rs 1200
O*: Rs 1210
O: Rs 1100
O: Rs 1221
E: $A=1000(1.1)^2=1210$; in the second year interest is also earned on the first year's interest.

#M
c: u1-growth-decay
Q: For $N=N_0e^{kt}$ with $k>0$, the time for $N$ to double is
O: $\dfrac{2}{k}$
O*: $\dfrac{\ln2}{k}$
O: $k\ln2$
O: $\dfrac{k}{\ln2}$
E: $e^{kt}=2\Rightarrow kt=\ln2$.
`);
