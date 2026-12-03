/* Unit 3 · Integration */
M12.addConcepts(3, String.raw`
#C u3-antiderivative Antiderivatives and the indefinite integral
pre: u2-basic-rules
R: $F$ is an antiderivative of $f$ if $F'=f$. All antiderivatives differ by a constant: $\int f(x)\,dx=F(x)+c$.
F: $$\int f(x)\,dx=F(x)+c\quad\Longleftrightarrow\quad F'(x)=f(x)$$
B: Integration is differentiation in reverse. Because the derivative of a constant is $0$, $x^2$, $x^2+5$ and $x^2-\pi$ all have derivative $2x$, so we write $\int2x\,dx=x^2+c$.
Parts of the notation: $\int$ is the integral sign, $f(x)$ the **integrand**, $dx$ shows the variable, $c$ the **constant of integration**.
**Always check** an answer by differentiating it: you must get the integrand back.
X: Solving $\frac{dy}{dx}=f(x)$ means finding all antiderivatives; a condition such as $y(0)=3$ then fixes $c$.
E: $\frac{dy}{dx}=6x^2\Rightarrow y=\int6x^2\,dx=2x^3+c$. Check: $(2x^3)'=6x^2$ ✓.
M: Forgetting $+c$ in an indefinite integral.

#C u3-standard-integrals Table of standard integrals
pre: u3-antiderivative, u2-trig-derivs, u2-exp-derivs, u2-inv-trig-derivs
R: Every differentiation formula read backwards gives an integral: $\int x^n\,dx=\frac{x^{n+1}}{n+1}$ $(n\ne-1)$, $\int\frac1x\,dx=\ln|x|$, $\int e^x\,dx=e^x$, $\int\cos x\,dx=\sin x$, …
F: $$\int x^n\,dx=\frac{x^{n+1}}{n+1}\ (n\neq-1),\quad \int\frac{dx}{x}=\ln|x|,\quad \int e^x\,dx=e^x,\quad \int a^x\,dx=\frac{a^x}{\ln a}$$ $$\int\cos x\,dx=\sin x,\ \int\sin x\,dx=-\cos x,\ \int\sec^2x\,dx=\tan x,\ \int\csc^2x\,dx=-\cot x,\ \int\sec x\tan x\,dx=\sec x,\ \int\csc x\cot x\,dx=-\csc x$$ $$\int\frac{dx}{\sqrt{1-x^2}}=\sin^{-1}x,\qquad \int\frac{dx}{1+x^2}=\tan^{-1}x,\qquad \int\frac{dx}{x\sqrt{x^2-1}}=\sec^{-1}|x|$$
B: Before integrating, **rewrite** the integrand as a sum of these standard forms: expand brackets, split fractions, write roots as powers.
$\int\frac{x+3}{\sqrt x}\,dx=\int\left(x^{1/2}+3x^{-1/2}\right)dx=\tfrac23x^{3/2}+6x^{1/2}+c$.
X: Also known: $\int\tan x\,dx=\ln|\sec x|$, $\int\cot x\,dx=\ln|\sin x|$, $\int\sec x\,dx=\ln|\sec x+\tan x|$, $\int\csc x\,dx=\ln|\csc x-\cot x|$. The last two come from multiplying by a clever form of 1, e.g. $\frac{\sec x+\tan x}{\sec x+\tan x}$, which makes the numerator the derivative of the denominator.
E: $\int\left(2^x+\dfrac1x\right)dx=\dfrac{2^x}{\ln2}+\ln|x|+c$.
M: $\int x^{-1}dx$ is $\ln|x|$, not $\frac{x^0}{0}$.

#C u3-integral-rules Rules of integration
pre: u3-standard-integrals, f-logs
R: Integrals split over sums and constants come out; $\int[f]^nf'\,dx=\frac{[f]^{n+1}}{n+1}$; $\int\frac{f'}{f}\,dx=\ln|f|$; $\int f(ax+b)\,dx=\frac1aF(ax+b)$.
F: $$\int[f(x)]^nf'(x)\,dx=\frac{[f(x)]^{n+1}}{n+1}+c,\qquad \int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+c,\qquad \int f(ax+b)\,dx=\frac1aF(ax+b)+c$$
B: These three patterns cover a large share of exam integrals:
- **power of a function times its derivative**: $\int(5x^2+7x-3)^7(10x+7)\,dx=\frac{(5x^2+7x-3)^8}{8}+c$;
- **derivative over function**: $\int\frac{2x}{x^2+1}dx=\ln(x^2+1)+c$;
- **linear inside**: $\int\cos(3x+1)\,dx=\tfrac13\sin(3x+1)+c$.
If the derivative is off by a constant factor, adjust it: $\int\frac{x}{x^2+1}dx=\frac12\int\frac{2x}{x^2+1}dx$.
E: $\int\frac{x}{\sqrt{x^2+4}}\,dx$: the derivative of $x^2+4$ is $2x$, so the integral is $\frac12\cdot2\sqrt{x^2+4}=\sqrt{x^2+4}+C$.
M: You can only adjust a missing **constant** factor, never a missing $x$.

#C u3-trig-integrals Integrals that need trigonometric identities
pre: u3-standard-integrals, f-compound, f-sum-product, f-trig-identities
R: Rewrite before integrating: $\tan^2x=\sec^2x-1$, $\cos^2x=\frac{1+\cos2x}2$, $\sin^2x=\frac{1-\cos2x}2$, products $\to$ sums, $1\pm\cos x\to2\cos^2\frac x2$ or $2\sin^2\frac x2$.
B: Squares and products of trig functions have no direct formula, so turn them into first powers or sums:
- $\int\tan^2x\,dx=\int(\sec^2x-1)dx=\tan x-x+c$;
- $\int\cos5x\cos2x\,dx=\frac12\int(\cos7x+\cos3x)dx$;
- $\int\frac{dx}{1-\cos x}=\int\frac{dx}{2\sin^2\frac x2}=\frac12\int\csc^2\frac x2\,dx=-\cot\frac x2+c$;
- $\csc^4x=\csc^2x(1+\cot^2x)$, then use $\int\cot^2x\csc^2x\,dx=-\frac{\cot^3x}3$.
X: Factorising also helps: $\dfrac{1-\cos^3x}{1-\cos x}=1+\cos x+\cos^2x$ (difference of cubes), and $\dfrac{\cos2x}{\cos x-\sin x}=\cos x+\sin x$ (difference of squares).
E: $\int\cos^23x\,dx=\int\frac{1+\cos6x}{2}\,dx=\frac x2+\frac{\sin6x}{12}+c$.
M: $\int\sin^2x\,dx\neq\frac{\sin^3x}3$.

#C u3-substitution Integration by substitution
pre: u3-integral-rules, u2-chain-rule
R: Choose $u=g(x)$ so that $g'(x)\,dx$ appears in the integrand; replace everything by $u$ and $du$, integrate, then substitute back.
F: $$\int f\big(g(x)\big)g'(x)\,dx=\int f(u)\,du,\qquad u=g(x),\ du=g'(x)\,dx$$
B: **Steps:**
1. Pick $u$: usually the inside of a power, root, exponential or log, or the denominator.
2. Compute $du=g'(x)\,dx$ and solve for the piece of the integrand you need.
3. Rewrite the whole integral in $u$ (no $x$ may remain).
4. Integrate, then put $u=g(x)$ back.
X: Good choices: $u=\ln x$ when $\frac1x$ is present; $u=e^x$ when $e^x\,dx$ is present; $u=\tan x$ when $\sec^2x\,dx$ is present; $u=\sin x$ when $\cos x\,dx$ is present.
Sometimes multiply top and bottom first to make the derivative appear: $\int\frac{dx}{1+e^{x}}=\int\frac{e^{-x}}{e^{-x}+1}dx=-\ln(1+e^{-x})+c$, because the numerator is minus the derivative of the denominator.
E: $\int x^2(x^3+1)^4dx$: $u=x^3+1$, $du=3x^2\,dx$, so $\frac13\int u^4du=\frac{u^5}{15}+c=\frac{(x^3+1)^5}{15}+c$.
E: $\int\frac{dx}{x\ln x}$: $u=\ln x$, $du=\frac{dx}{x}$, so $\int\frac{du}u=\ln|\ln x|+c$.
M: Leaving some $x$'s in the integral after substituting.

#C u3-special-forms Standard forms with $a^2\pm x^2$
pre: u3-substitution
R: $\int\frac{dx}{a^2+x^2}=\frac1a\tan^{-1}\frac xa$, $\int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa$, $\int\frac{dx}{a^2-x^2}=\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|$, $\int\frac{dx}{x^2-a^2}=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|$.
F: $$\int\frac{dx}{a^2+x^2}=\frac1a\tan^{-1}\frac xa,\quad \int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa,\quad \int\frac{dx}{x\sqrt{x^2-a^2}}=\frac1a\sec^{-1}\frac xa$$ $$\int\frac{dx}{a^2-x^2}=\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|,\quad \int\frac{dx}{x^2-a^2}=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|,\quad \int\frac{dx}{\sqrt{x^2\pm a^2}}=\ln\left|x+\sqrt{x^2\pm a^2}\right|$$
B: After a substitution such as $u=e^x$ or $u=\sin x$, many integrals turn into one of these forms. Identify $a$ (for example $9-u^2$ gives $a=3$) and apply the formula.
X: The log forms come from partial fractions: $\frac{1}{a^2-x^2}=\frac1{2a}\left(\frac1{a-x}+\frac1{a+x}\right)$.
E: $\int\frac{\cos x}{4+\sin^2x}dx$: $u=\sin x$ gives $\int\frac{du}{4+u^2}=\frac12\tan^{-1}\frac u2+c=\frac12\tan^{-1}\left(\frac{\sin x}{2}\right)+c$.
M: The $\frac1a$ in front of $\tan^{-1}$ is easy to forget.

#C u3-trig-substitution Trigonometric substitution
pre: u3-substitution, f-trig-identities
R: For $\sqrt{a^2-x^2}$ put $x=a\sin\theta$; for $\sqrt{a^2+x^2}$ put $x=a\tan\theta$; for $\sqrt{x^2-a^2}$ put $x=a\sec\theta$.
B: The identity removes the square root: $a^2-a^2\sin^2\theta=a^2\cos^2\theta$, $a^2+a^2\tan^2\theta=a^2\sec^2\theta$, $a^2\sec^2\theta-a^2=a^2\tan^2\theta$.
After integrating in $\theta$, draw a right triangle from the substitution to return to $x$.
E: $\int\frac{dx}{(4-x^2)^{3/2}}$: $x=2\sin\theta$, $dx=2\cos\theta\,d\theta$, $(4-x^2)^{3/2}=8\cos^3\theta$. The integral is $\frac14\int\sec^2\theta\,d\theta=\frac14\tan\theta=\frac{x}{4\sqrt{4-x^2}}+c$.
M: Forgetting to change $dx$ into $d\theta$.

#C u3-by-parts Integration by parts
pre: u3-integral-rules, u2-basic-rules
R: $\int u\,dv=uv-\int v\,du$: differentiate one factor ($u$), integrate the other ($dv$). Choose $u$ by **LIATE**: Log, Inverse trig, Algebraic, Trig, Exponential.
F: $$\int u\,\frac{dv}{dx}\,dx=uv-\int v\,\frac{du}{dx}\,dx$$
B: It comes from the product rule $(uv)'=u'v+uv'$ integrated and rearranged.
Choose as $u$ the factor that becomes **simpler** when differentiated (a polynomial, $\ln x$, $\tan^{-1}x$), and as $dv$ something you can integrate ($e^{ax}$, $\sin$, $\cos$, $\sec^2$).
**Integrals of single functions** such as $\int\ln x\,dx$ or $\int\sin^{-1}x\,dx$: take $dv=dx$ (i.e. multiply by 1).
X: A polynomial of degree $n$ needs $n$ rounds of parts: $\int x^2e^{ax}dx$ needs two. The **tabular method** keeps it tidy: differentiate $x^2\to2x\to2\to0$, integrate $e^{ax}\to\frac{e^{ax}}a\to\frac{e^{ax}}{a^2}\to\frac{e^{ax}}{a^3}$, and combine with alternating signs $+,-,+$.
E: $\int x\sin3x\,dx$: $u=x$, $dv=\sin3x\,dx$, $v=-\frac{\cos3x}3$. Result $-\frac{x\cos3x}3+\int\frac{\cos3x}3dx=-\frac{x\cos3x}3+\frac{\sin3x}9+c$.
E: $\int\cos^{-1}x\,dx=x\cos^{-1}x+\int\frac{x}{\sqrt{1-x^2}}\,dx=x\cos^{-1}x-\sqrt{1-x^2}+c$.
M: Choosing $u=e^x$ and $dv=x\,dx$ makes the integral harder, not easier.

#C u3-ex-pattern The pattern $\int e^{x}\,[f(x)+f'(x)]\,dx=e^xf(x)$
pre: u3-by-parts
R: If the integrand is $e^x$ times (a function + its derivative), the answer is $e^x$ times that function: $\int e^x[f+f']\,dx=e^xf+c$. More generally $\int e^{kx}[kf+f']\,dx=e^{kx}f+c$.
F: $$\int e^x\big[f(x)+f'(x)\big]dx=e^xf(x)+c,\qquad \int e^{kx}\big[kf(x)+f'(x)\big]dx=e^{kx}f(x)+c$$
B: Why: by the product rule, $\frac{d}{dx}\left[e^xf(x)\right]=e^xf(x)+e^xf'(x)$.
**How to use it:** split the bracket into a function and its derivative.
$\int e^x(\sin x+\cos x)\,dx$: with $f=\sin x$ we have $f'=\cos x$, so the answer is $e^x\sin x+c$.
E: $\int e^x\left(\ln x+\dfrac1x\right)dx$: $f=\ln x$ and $f'=\frac1x$, so the answer is $e^x\ln x+c$.
E: $\int e^{2x}(2x^2+2x)\,dx$: try $f=x^2$; then $2f+f'=2x^2+2x$ ✓, so the answer is $e^{2x}x^2+c$.
M: Applying the pattern when the two parts are not a function and its derivative.

#C u3-cyclic-parts Repeated (cyclic) integration by parts
pre: u3-by-parts
R: Sometimes integrating by parts twice brings back the original integral $I$; then solve the equation for $I$.
B: Typical cases: an exponential times a sine or cosine, and odd powers of $\sec$ or $\csc$.
1. Call the integral $I$.
2. Integrate by parts (twice if needed) until $I$ reappears on the right.
3. Move it to the left and divide.
X: Keep the **same type** of choice in every round (for example, always take the trigonometric factor as $u$); switching would simply undo the previous step.
E: $I=\int\sec^3x\,dx$: take $u=\sec x$, $dv=\sec^2x\,dx$, $v=\tan x$. Then $I=\sec x\tan x-\int\sec x\tan^2x\,dx=\sec x\tan x-\int\sec x(\sec^2x-1)\,dx=\sec x\tan x-I+\int\sec x\,dx$. So $2I=\sec x\tan x+\ln|\sec x+\tan x|$ and $I=\frac12\sec x\tan x+\frac12\ln|\sec x+\tan x|+c$.
M: Forgetting that the constant of integration is added only at the end.

#C u3-sqrt-forms The integrals $\int\sqrt{x^2\pm a^2}\,dx$ and $\int\sqrt{a^2-x^2}\,dx$
pre: u3-by-parts, u3-special-forms, f-complete-square
R: $\int\sqrt{x^2+a^2}\,dx=\frac x2\sqrt{x^2+a^2}+\frac{a^2}2\ln\left|x+\sqrt{x^2+a^2}\right|+c$; similar formulas hold for $\sqrt{x^2-a^2}$ and $\sqrt{a^2-x^2}$.
F: $$\int\sqrt{x^2\pm a^2}\,dx=\frac x2\sqrt{x^2\pm a^2}\pm\frac{a^2}2\ln\left|x+\sqrt{x^2\pm a^2}\right|+c,\qquad \int\sqrt{a^2-x^2}\,dx=\frac x2\sqrt{a^2-x^2}+\frac{a^2}2\sin^{-1}\frac xa+c$$
B: They are proved by parts with $dv=dx$ (the function times 1), which brings back the original integral. For a quadratic under the root, complete the square first: $\sqrt{x^2-4x+13}=\sqrt{(x-2)^2+3^2}$, then use the formula with $x-2$ in place of $x$ and $a=3$.

#C u3-partial-fractions Partial fractions
pre: f-factor, f-linear-eq, u3-integral-rules
R: Split a proper rational function into simple fractions, one for each factor of the denominator, then integrate each piece (they give logs and $\tan^{-1}$ terms).
F: $$\frac{px+q}{(x-a)(x-b)}=\frac A{x-a}+\frac B{x-b},\quad \frac{\cdots}{(x-a)^2}\to\frac A{x-a}+\frac B{(x-a)^2},\quad \frac{\cdots}{(x-a)(x^2+k)}\to\frac A{x-a}+\frac{Bx+C}{x^2+k}$$
B: **The four cases:**
1. Distinct linear factors: one constant over each.
2. Repeated linear factor $(x-a)^n$: $\frac{A_1}{x-a}+\frac{A_2}{(x-a)^2}+\dots+\frac{A_n}{(x-a)^n}$.
3. Irreducible quadratic $x^2+bx+c$: a numerator $Bx+C$.
4. Repeated quadratic: $\frac{B_1x+C_1}{q}+\frac{B_2x+C_2}{q^2}$.
**Finding the constants:** multiply through by the denominator, then put convenient values of $x$ (the roots) or compare coefficients.
X: The "cover-up" shortcut for distinct linear factors: to find $A$ in $\frac{x+5}{(x-1)(x+2)}$, cover $(x-1)$ and put $x=1$ in the rest: $A=\frac{1+5}{1+2}=2$.
E: $\frac{x+5}{(x-1)(x+2)}=\frac2{x-1}-\frac1{x+2}$, so $\int=2\ln|x-1|-\ln|x+2|+c$.
M: Using a constant (not $Bx+C$) over an irreducible quadratic.

#C u3-improper-fraction Improper fractions: divide first
pre: u3-partial-fractions
R: If the degree of the numerator is at least the degree of the denominator, do long division first: quotient + remainder/denominator.
B: $\dfrac{x^2+1}{x^2-1}=1+\dfrac{2}{x^2-1}$: the polynomial part integrates directly and the proper fraction is split into partial fractions.
Also check whether the numerator and denominator share a factor; then the fraction simply cancels.
M: Applying partial fractions to an improper fraction gives wrong constants.

#C u3-definite The definite integral and the fundamental theorem
pre: u3-antiderivative
R: $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$, where $F$ is any antiderivative of $f$; no constant is needed.
F: $$\int_a^bf(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a)$$
B: Find an antiderivative, substitute the **upper** limit, substitute the **lower** limit, and subtract. The constant $c$ would cancel, so it is left out.
Geometrically, for $f\ge0$, $\int_a^bf\,dx$ is the area under the curve from $a$ to $b$.
E: $\int_0^2(3x^2-2x)\,dx=\left[x^3-x^2\right]_0^2=(8-4)-0=4$.
M: Subtracting in the wrong order ($F(a)-F(b)$).

#C u3-definite-sub Substitution in definite integrals
pre: u3-definite, u3-substitution
R: When you substitute $u=g(x)$ in a definite integral, change the limits too: $x=a\to u=g(a)$, $x=b\to u=g(b)$; then you never need to return to $x$.
B: Example: $\int_0^{\pi/2}\sin x\cos^2x\,dx$ with $u=\cos x$: $x=0\to u=1$, $x=\frac\pi2\to u=0$, $du=-\sin x\,dx$. The integral becomes $\int_1^0u^2\,(-du)=\int_0^1u^2\,du=\frac13$.
M: Changing the variable but keeping the old limits.

#C u3-def-properties Properties of definite integrals
pre: u3-definite
R: $\int_a^af=0$, $\int_b^af=-\int_a^bf$, $\int_a^bf=\int_a^cf+\int_c^bf$, constants come out, and the variable's name does not matter.
F: $$\int_b^af=-\int_a^bf,\qquad \int_a^bf=\int_a^cf+\int_c^bf,\qquad \int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg$$
B: These let you rearrange integrals without knowing $f$:
- reversing the limits changes the sign;
- adjacent intervals add: $\int_0^3f+\int_3^{10}f=\int_0^{10}f$;
- linearity: $\int_3^9(2f+5)\,dx=2\int_3^9f\,dx+5\times(9-3)$.
X: A good habit is to write every integral as a difference of values of an antiderivative $F$: $\int_a^bf=F(b)-F(a)$. Then sums of integrals become sums of $F$ values that cancel visibly.
E: If $\int_0^2f=7$ and $\int_0^5f=11$, then $\int_2^5f=11-7=4$.
M: $\int_a^b(2f+5)\,dx$ is not $2\int f+5$; the constant $5$ integrates to $5(b-a)$.

#C u3-king-property The reflection property $\int_a^bf(x)\,dx=\int_a^bf(a+b-x)\,dx$
pre: u3-def-properties, u3-definite-sub
R: Replacing $x$ by $a+b-x$ does not change a definite integral over $[a,b]$; with $a=0$: $\int_0^bf(x)\,dx=\int_0^bf(b-x)\,dx$.
F: $$\int_a^bf(x)\,dx=\int_a^bf(a+b-x)\,dx$$
B: **Proof:** substitute $u=a+b-x$: $x=a\to u=b$, $x=b\to u=a$, $dx=-du$, and flip the limits back.
**Typical use:** call the integral $I$, write the same integral after replacing $x$ by $a+b-x$, then **add** the two forms. The awkward parts often cancel or add up to something simple.
X: If adding gives $2I=\int_a^b1\,dx=b-a$, then $I=\frac{b-a}2$. If replacing $x$ makes the integrand change sign, then $I=-I$, so $I=0$.
E: $I=\int_2^5\frac{x^3}{x^3+(7-x)^3}dx$. Replacing $x$ by $7-x$ gives $\int_2^5\frac{(7-x)^3}{(7-x)^3+x^3}dx$. Adding, $2I=\int_2^51\,dx=3$, so $I=\frac32$.
M: Forgetting to change *every* $x$ in the integrand.

#C u3-even-odd Even and odd functions on $[-a,a]$
pre: u3-def-properties
R: If $f$ is odd ($f(-x)=-f(x)$), $\int_{-a}^af=0$; if $f$ is even ($f(-x)=f(x)$), $\int_{-a}^af=2\int_0^af$.
B: Odd functions are symmetric through the origin, so the area above cancels the area below. Even functions are mirror-symmetric in the $y$-axis.
Examples: $x$, $x^3$, $\sin x$, $x\cos x$ are odd; $x^2$, $\cos x$, $|x|$ are even. A product of an odd and an even function is odd.
E: $\int_{-2}^2(x^3+x)\cos x\,dx=0$ because $(x^3+x)\cos x$ is odd.
M: Using the odd-function rule on an interval that is not symmetric.

#C u3-abs-integral Integrating piecewise and absolute-value functions
pre: u3-definite, f-abs
R: Split the interval at the points where the formula changes (where the inside of $|\,\cdot\,|$ is zero) and integrate each piece with its own formula.
B: $\int_{-2}^2|x^2-1|\,dx$: $x^2-1<0$ on $(-1,1)$ and $\ge0$ outside. So
$$\int_{-2}^{-1}(x^2-1)\,dx+\int_{-1}^{1}(1-x^2)\,dx+\int_{1}^{2}(x^2-1)\,dx=\frac43+\frac43+\frac43=4.$$
E: $\int_0^3|x-1|\,dx=\int_0^1(1-x)\,dx+\int_1^3(x-1)\,dx=\frac12+2=\frac52$.
M: Integrating $|f|$ as if it were $f$ over the whole interval.

#C u3-ftc1 Differentiating an integral with variable limits
pre: u3-definite, u2-chain-rule
R: $\dfrac{d}{dx}\displaystyle\int_a^xf(t)\,dt=f(x)$; with variable limits, $\dfrac{d}{dx}\int_{g(x)}^{h(x)}f(t)\,dt=f(h(x))h'(x)-f(g(x))g'(x)$.
F: $$\frac{d}{dx}\int_{g(x)}^{h(x)}f(t)\,dt=f\big(h(x)\big)h'(x)-f\big(g(x)\big)g'(x)$$
B: This is the first fundamental theorem: integrating and then differentiating gives the integrand back, evaluated at the upper limit. You never need to evaluate the integral itself.
E: $\frac{d}{dx}\int_0^{x^2}\cos t\,dt=\cos(x^2)\cdot2x$.

#C u3-area-under Area between a curve and the $x$-axis
pre: u3-definite, f-zero-product
R: Area $=\int_a^b|f(x)|\,dx$: where the curve is below the axis the integral is negative, so split at the roots and add the absolute values.
B: **Steps:**
1. Find where the curve meets the $x$-axis (solve $f(x)=0$).
2. Split $[a,b]$ at those roots.
3. Integrate each piece; take the absolute value of any negative result.
4. Add.
A quick sketch tells you which parts are above and which below.
E: Area between $y=x^2-5x+4$ and the $x$-axis: roots $1$ and $4$; $\int_1^4(x^2-5x+4)\,dx=-\frac92$, so the area is $\frac92$.
M: Integrating straight across a root, so that areas above and below cancel.

#C u3-area-between Area between two curves
pre: u3-area-under
R: Area $=\displaystyle\int_a^b\big(\text{upper}-\text{lower}\big)\,dx$, where $a,b$ are the $x$-coordinates of the intersection points.
B: 1. Solve the two equations together to find the intersection points.
2. Decide which curve is on top between them (test a point).
3. Integrate (top $-$ bottom).
If the curves cross in between, split there.
E: $y=13-x^2$ and $y=2x+5$: they meet where $x^2+2x-8=0$, $x=-4,2$. Area $=\int_{-4}^2(8-2x-x^2)\,dx=36$.
M: Subtracting top from bottom gives a negative area.

#C u3-area-y Area with respect to $y$
pre: u3-area-under
R: When curves are easier written as $x=g(y)$, use horizontal strips: area $=\displaystyle\int_c^d(\text{right}-\text{left})\,dy$.
B: Useful for parabolas like $x=9-y^2$ or $y^2=2x+10$. Find the $y$-coordinates where the curves meet, and integrate the right curve minus the left curve with respect to $y$.
E: Area between $x=4-y^2$ and the $y$-axis: $y$ from $-2$ to $2$, area $=\int_{-2}^2(4-y^2)\,dy=\frac{32}3$.

#C u3-signed-area Signed area and total area
pre: u3-area-under
R: The definite integral gives **signed** area (above the axis counts $+$, below counts $-$); total area counts every part as positive.
B: Signed area $=\int_a^bf\,dx$. Total area $=\int_a^b|f|\,dx$. They are equal exactly when $f\ge0$ on $[a,b]$.
In motion problems, signed area under $v(t)$ is **displacement** and total area is **distance**.

#C u3-motion Velocity, displacement and distance by integration
pre: u3-definite, u3-signed-area
R: $v=\int a\,dt$ and $s=\int v\,dt$ (use initial values to find the constants); displacement $=\int_{t_1}^{t_2}v\,dt$, distance $=\int_{t_1}^{t_2}|v|\,dt$.
F: $$v(t)=\int a(t)\,dt,\quad s(t)=\int v(t)\,dt,\quad \text{displacement}=\int_{t_1}^{t_2}v\,dt,\quad \text{distance}=\int_{t_1}^{t_2}|v|\,dt$$
B: For distance, find when $v=0$ (the particle turns around), split the time interval there, and add the absolute values.
E: $a=6t-18$, $v(0)=15$: $v=3t^2-18t+15=3(t-1)(t-5)$, which changes sign at $t=1$ and $t=5$.
M: Using displacement when the question asks for distance.

#C u3-growth-model Growth proportional to size
pre: u3-antiderivative, f-e-number, f-logs
R: If $\frac{dN}{dt}=kN$, then $N=N_0e^{kt}$; two data points fix $N_0$ and $k$.
B: "The rate of growth is proportional to the number present" means $\frac{dN}{dt}=kN$. Separating, $\int\frac{dN}N=\int k\,dt$, so $\ln N=kt+c$ and $N=N_0e^{kt}$.
Often $e^k$ turns out to be a nice number, giving $N=N_0\,b^t$.
E: $N(0)=50$, $N(3)=400$: $e^{3k}=8\Rightarrow e^k=2$, so $N=50\cdot2^t$.

#C u3-average-value Average value of a function
pre: u3-definite
R: The average value of $f$ on $[a,b]$ is $f_{\text{av}}=\dfrac{1}{b-a}\displaystyle\int_a^bf(x)\,dx$.
B: It is the height of the rectangle on $[a,b]$ with the same area as the region under the curve.
E: $f(x)=x^2+2$ on $[-1,2]$: $\frac13\int_{-1}^2(x^2+2)\,dx=\frac13(3+6)=3$.

#C u3-dosage Repeated drug doses
pre: f-e-number
R: Each dose contributes its own decaying term; the total concentration is the sum of the contributions of all doses already given.
B: If one dose gives $C(t)=C_0e^{-kt}$, a dose given at time $T$ contributes $C_0e^{-k(t-T)}$ for $t\ge T$ (and nothing before $T$). Add these for all doses given so far.
Just before a new dose the total is the sum of the older doses; just after, add $C_0$.
E: Doses at $t=0$ and $t=6$ with $C=10e^{-0.1t}$: at $t=9$, total $=10e^{-0.9}+10e^{-0.3}\approx4.07+7.41=11.47$.
`);

M12.addQuestions(3, String.raw`
#Q 3.1 1(i)
Q: Find all antiderivatives: $\dfrac{dy}{dx}=100x^4$.
T: u3-antiderivative, u3-standard-integrals
S: $y=\displaystyle\int100x^4\,dx=100\cdot\frac{x^5}{5}+c$.
C: u3-standard-integrals
X: Power rule for integrals: $\displaystyle\int x^n\,dx=\frac{x^{n+1}}{n+1}+c$ ($n\ne-1$).
X: With $n=4$: $\displaystyle\int x^4\,dx=\frac{x^5}5$.
X: A constant multiplier stays in front: $100\cdot\dfrac{x^5}5$.
S: $y=20x^5+c$. Check: $\frac{d}{dx}(20x^5)=100x^4$ ✓.
X: $\dfrac{100}{5}=20$.
X: Check: $\dfrac{d}{dx}(20x^5+c)=20\cdot5x^4=100x^4$ ✓.
A: $y=20x^5+c$.

#Q 3.1 1(ii)
Q: Find all antiderivatives: $\dfrac{dy}{dt}=2+24t^3-10t^4$.
T: u3-antiderivative, u3-standard-integrals
S: Integrate term by term: $y=2t+24\cdot\dfrac{t^4}4-10\cdot\dfrac{t^5}5+c$.
C: u3-standard-integrals
X: $\displaystyle\int2\,dt=2t$.
X: $\displaystyle\int24t^3\,dt=24\cdot\frac{t^4}4=6t^4$.
X: $\displaystyle\int10t^4\,dt=10\cdot\frac{t^5}5=2t^5$, with the minus sign in front.
X: One constant $c$ covers all three terms.
A: $y=2t+6t^4-2t^5+c$.

#Q 3.1 2(i)
Q: Evaluate $\displaystyle\int(1+2t)\,dt$ and check by differentiation.
T: u3-standard-integrals, u3-antiderivative
S: $\int(1+2t)\,dt=t+t^2+c$.
X: $\displaystyle\int1\,dt=t$.
X: $\displaystyle\int2t\,dt=2\cdot\frac{t^2}2=t^2$.
S: Check: $\frac{d}{dt}(t+t^2)=1+2t$ ✓.
X: $(t)'=1$ and $(t^2)'=2t$; the constant gives $0$.
A: $t+t^2+c$.

#Q 3.1 2(ii)
Q: Evaluate $\displaystyle\int(3u^2+4u)\,du$ and check by differentiation.
T: u3-standard-integrals
S: $\int(3u^2+4u)\,du=u^3+2u^2+c$.
X: $\displaystyle\int3u^2\,du=3\cdot\frac{u^3}3=u^3$.
X: $\displaystyle\int4u\,du=4\cdot\frac{u^2}2=2u^2$.
S: Check: $\frac{d}{du}(u^3+2u^2)=3u^2+4u$ ✓.
X: $(u^3)'=3u^2$ and $(2u^2)'=4u$.
A: $u^3+2u^2+c$.

#Q 3.1 2(iii)
Q: Evaluate $\displaystyle\int100x^8\,dx$ and check by differentiation.
T: u3-standard-integrals
S: $\int100x^8\,dx=100\cdot\dfrac{x^9}{9}+c=\dfrac{100}{9}x^9+c$.
X: $n=8$: raise the power to $9$ and divide by $9$.
X: $100\cdot\dfrac{x^9}{9}=\dfrac{100}9x^9$.
S: Check: $\frac{d}{dx}\left(\frac{100}9x^9\right)=100x^8$ ✓.
X: $\dfrac{100}9\cdot9x^8=100x^8$.
A: $\frac{100}{9}x^9+c$.

#Q 3.1 2(iv)
Q: Evaluate $\displaystyle\int(2x^{-2}+3x^{-3})\,dx$ and check by differentiation.
T: u3-standard-integrals, f-indices
S: Power rule on each term: $2\cdot\dfrac{x^{-1}}{-1}+3\cdot\dfrac{x^{-2}}{-2}+c$.
C: u3-standard-integrals
X: $\displaystyle\int x^{-2}\,dx=\frac{x^{-2+1}}{-2+1}=\frac{x^{-1}}{-1}$.
X: $\displaystyle\int x^{-3}\,dx=\frac{x^{-3+1}}{-3+1}=\frac{x^{-2}}{-2}$.
S: $=-\dfrac2x-\dfrac{3}{2x^2}+c$. Check: derivative is $2x^{-2}+3x^{-3}$ ✓.
X: $2\cdot\dfrac{x^{-1}}{-1}=-2x^{-1}=-\dfrac2x$.
X: $3\cdot\dfrac{x^{-2}}{-2}=-\dfrac32x^{-2}=-\dfrac{3}{2x^2}$.
X: Check: $\left(-2x^{-1}\right)'=2x^{-2}$ and $\left(-\tfrac32x^{-2}\right)'=3x^{-3}$ ✓.
A: $-\dfrac2x-\dfrac3{2x^2}+c$.

#Q 3.1 3(i)
Q: Evaluate $\displaystyle\int(5x^3+10x+20)\,dx$.
T: u3-standard-integrals
S: $\dfrac{5x^4}4+\dfrac{10x^2}2+20x+c$.
X: $\displaystyle\int5x^3\,dx=\frac{5x^4}{4}$.
X: $\displaystyle\int10x\,dx=\frac{10x^2}2=5x^2$.
X: $\displaystyle\int20\,dx=20x$.
A: $\frac54x^4+5x^2+20x+c$.

#Q 3.1 3(ii)
Q: Evaluate $\displaystyle\int x^2\left(x+\frac1x\right)dx$.
T: u3-standard-integrals, f-expand
S: Expand first: $x^2\left(x+\frac1x\right)=x^3+x$.
W: There is no product rule for integrals, so multiply out before integrating.
C: f-expand
X: $x^2\cdot x=x^3$.
X: $x^2\cdot\dfrac1x=x$.
S: $\int(x^3+x)\,dx=\dfrac{x^4}4+\dfrac{x^2}2+c$.
X: $\displaystyle\int x^3\,dx=\frac{x^4}4$ and $\displaystyle\int x\,dx=\frac{x^2}2$.
A: $\frac{x^4}{4}+\frac{x^2}{2}+c$.

#Q 3.1 3(iii)
Q: Evaluate $\displaystyle\int\left(\sqrt y+\frac1y\right)^2dy$, $y>0$.
T: u3-standard-integrals, f-expand, f-indices
S: Expand: $\left(y^{1/2}+y^{-1}\right)^2=y+2y^{-1/2}+y^{-2}$.
W: $2\cdot y^{1/2}\cdot y^{-1}=2y^{-1/2}$.
C: f-expand, f-indices
X: $\sqrt y=y^{1/2}$ and $\dfrac1y=y^{-1}$.
X: $(a+b)^2=a^2+2ab+b^2$ with $a=y^{1/2}$, $b=y^{-1}$.
X: $a^2=y$; $\ 2ab=2y^{1/2-1}=2y^{-1/2}$; $\ b^2=y^{-2}$.
S: Integrate: $\dfrac{y^2}2+2\cdot\dfrac{y^{1/2}}{1/2}+\dfrac{y^{-1}}{-1}+c=\dfrac{y^2}2+4\sqrt y-\dfrac1y+c$.
C: u3-standard-integrals
X: $\displaystyle\int y\,dy=\frac{y^2}{2}$.
X: $\displaystyle\int2y^{-1/2}\,dy=2\cdot\frac{y^{1/2}}{1/2}=4y^{1/2}=4\sqrt y$.
X: $\displaystyle\int y^{-2}\,dy=\frac{y^{-1}}{-1}=-\frac1y$.
A: $\frac{y^2}{2}+4\sqrt y-\frac1y+c$.

#Q 3.1 3(iv)
Q: Evaluate $\displaystyle\int\frac{\sqrt x\,(x+2)}{x}\,dx$, $x>0$.
T: u3-standard-integrals, f-indices
S: Simplify: $\dfrac{x^{1/2}(x+2)}{x}=x^{-1/2}(x+2)=x^{1/2}+2x^{-1/2}$.
C: f-indices
X: $\sqrt x=x^{1/2}$, and dividing by $x$ subtracts 1 from the power: $x^{1/2}\div x=x^{-1/2}$.
X: Multiply into the bracket: $x^{-1/2}\cdot x=x^{1/2}$ and $x^{-1/2}\cdot2=2x^{-1/2}$.
S: Integrate: $\dfrac23x^{3/2}+4x^{1/2}+c$.
X: $\displaystyle\int x^{1/2}\,dx=\frac{x^{3/2}}{3/2}=\frac23x^{3/2}$.
X: $\displaystyle\int2x^{-1/2}\,dx=2\cdot\frac{x^{1/2}}{1/2}=4x^{1/2}$.
A: $\frac23x^{3/2}+4\sqrt x+c$.

#Q 3.1 3(v)
Q: Evaluate $\displaystyle\int\frac{x+1}{\sqrt{x+2}}\,dx$.
T: u3-integral-rules, f-indices
S: Make the numerator match the root: $x+1=(x+2)-1$, so the integrand is $(x+2)^{1/2}-(x+2)^{-1/2}$.
W: Writing the numerator in terms of $x+2$ splits the fraction into two simple powers of $(x+2)$.
!:
X: $x+1=(x+2)-1$.
X: $\dfrac{(x+2)-1}{(x+2)^{1/2}}=\dfrac{x+2}{(x+2)^{1/2}}-\dfrac{1}{(x+2)^{1/2}}$.
X: $=(x+2)^{1/2}-(x+2)^{-1/2}$.
S: Integrate (linear inside, coefficient 1): $\dfrac23(x+2)^{3/2}-2(x+2)^{1/2}+c$.
C: u3-integral-rules
X: $\displaystyle\int(x+2)^{1/2}dx=\frac{(x+2)^{3/2}}{3/2}=\frac23(x+2)^{3/2}$.
Y: The inside $x+2$ has derivative 1, so the power rule works directly.
X: $\displaystyle\int(x+2)^{-1/2}dx=\frac{(x+2)^{1/2}}{1/2}=2(x+2)^{1/2}$.
S: Factor: $\dfrac23\sqrt{x+2}\,\big[(x+2)-3\big]=\dfrac23\sqrt{x+2}\,(x-1)+c$.
X: $(x+2)^{3/2}=(x+2)\sqrt{x+2}$, so take out $\tfrac23\sqrt{x+2}$.
X: $\tfrac23\sqrt{x+2}\,(x+2)-2\sqrt{x+2}=\tfrac23\sqrt{x+2}\,\big[(x+2)-3\big]$.
Y: $2=\tfrac23\cdot3$.
X: $(x+2)-3=x-1$.
A: $\frac23\sqrt{x+2}\,(x-1)+c$.

#Q 3.1 3(vi)
Q: Evaluate $\displaystyle\int\frac{ax+b}{\sqrt{ax^2+2bx+c}}\,dx$.
T: u3-integral-rules
S: The derivative of $ax^2+2bx+c$ is $2(ax+b)$, so the integrand is $\dfrac12\cdot\dfrac{f'(x)}{\sqrt{f(x)}}$ with $f=ax^2+2bx+c$.
C: u3-integral-rules
!:
X: $\dfrac{d}{dx}(ax^2+2bx+c)=2ax+2b=2(ax+b)$.
X: So $ax+b=\tfrac12f'(x)$ and the integrand is $\dfrac{\frac12f'}{\sqrt f}$.
S: $\displaystyle\int f^{-1/2}f'\,dx=\frac{f^{1/2}}{1/2}=2\sqrt f$, so the integral is $\dfrac12\cdot2\sqrt{ax^2+2bx+c}+C$.
X: $\displaystyle\int f^{-1/2}f'\,dx=\frac{f^{1/2}}{1/2}=2f^{1/2}$.
Y: This is the power rule with $f$ in place of $x$; the $f'$ is what makes it work.
X: $\tfrac12\cdot2\sqrt f=\sqrt f$.
A: $\sqrt{ax^2+2bx+c}+C$.

#Q 3.1 3(vii)
Q: Evaluate $\displaystyle\int\frac{1}{\sqrt{x+1}+\sqrt x}\,dx$, $x>0$.
T: f-surds, u3-standard-integrals
S: Rationalise: multiply top and bottom by $\sqrt{x+1}-\sqrt x$. The denominator becomes $(x+1)-x=1$.
C: f-surds
!:
X: Multiply by $\dfrac{\sqrt{x+1}-\sqrt x}{\sqrt{x+1}-\sqrt x}$, which equals 1.
X: Bottom: $(\sqrt{x+1}+\sqrt x)(\sqrt{x+1}-\sqrt x)=(\sqrt{x+1})^2-(\sqrt x)^2$.
X: $=(x+1)-x=1$.
S: So the integral is $\int\left[(x+1)^{1/2}-x^{1/2}\right]dx=\dfrac23(x+1)^{3/2}-\dfrac23x^{3/2}+c$.
C: u3-integral-rules
X: The integrand is now $\sqrt{x+1}-\sqrt x=(x+1)^{1/2}-x^{1/2}$.
X: $\displaystyle\int(x+1)^{1/2}dx=\tfrac23(x+1)^{3/2}$ and $\displaystyle\int x^{1/2}dx=\tfrac23x^{3/2}$.
A: $\frac23\left[(x+1)^{3/2}-x^{3/2}\right]+c$.

#Q 3.1 3(xi)
Q: Evaluate $\displaystyle\int(3x+3^x+x^3)\,dx$.
T: u3-standard-integrals
S: $\int3x\,dx=\dfrac{3x^2}2$, $\ \int3^x\,dx=\dfrac{3^x}{\ln3}$, $\ \int x^3\,dx=\dfrac{x^4}4$.
W: $3^x$ is an exponential (variable in the power), not a power of $x$.
C: u3-standard-integrals
X: $\displaystyle\int3x\,dx=3\cdot\frac{x^2}2$.
X: $\displaystyle\int a^x\,dx=\frac{a^x}{\ln a}$, because $\dfrac{d}{dx}a^x=a^x\ln a$.
X: $\displaystyle\int x^3\,dx=\frac{x^4}4$.
A: $\frac{3x^2}{2}+\frac{3^x}{\ln3}+\frac{x^4}{4}+c$.

#Q 3.1 3(xiii)
Q: Evaluate $\displaystyle\int\frac{1}{1+\sqrt{2+x}}\,dx$.
T: u3-substitution, f-fractions
S: Let $u=\sqrt{2+x}$, so $x=u^2-2$ and $dx=2u\,du$.
C: u3-substitution
X: $u=\sqrt{2+x}\Rightarrow u^2=2+x\Rightarrow x=u^2-2$.
X: $\dfrac{dx}{du}=2u$, so $dx=2u\,du$.
S: The integral becomes $\displaystyle\int\frac{2u}{1+u}\,du=2\int\left(1-\frac{1}{1+u}\right)du$.
W: $\frac{u}{1+u}=\frac{(1+u)-1}{1+u}=1-\frac1{1+u}$.
C: f-fractions
!:
X: $\dfrac{1}{1+\sqrt{2+x}}\,dx=\dfrac{1}{1+u}\cdot2u\,du$.
X: $\dfrac{u}{1+u}=\dfrac{(1+u)-1}{1+u}=1-\dfrac1{1+u}$.
S: $=2u-2\ln|1+u|+c=2\sqrt{2+x}-2\ln\left(1+\sqrt{2+x}\right)+c$.
X: $\displaystyle\int1\,du=u$ and $\displaystyle\int\frac{du}{1+u}=\ln|1+u|$.
X: $2\left(u-\ln|1+u|\right)$, then put $u=\sqrt{2+x}$ back.
X: $1+\sqrt{2+x}>0$, so the absolute value bars can be dropped.
A: $2\sqrt{2+x}-2\ln\left(1+\sqrt{2+x}\right)+c$.

#Q 3.1 4(i)
Q: Evaluate $\displaystyle\int\csc x\,dx$.
T: u3-standard-integrals, u3-integral-rules
S: Multiply top and bottom by $\csc x-\cot x$: $\displaystyle\int\frac{\csc^2x-\csc x\cot x}{\csc x-\cot x}\,dx$.
W: This clever factor makes the numerator the derivative of the denominator.
!:
X: $\csc x\cdot\dfrac{\csc x-\cot x}{\csc x-\cot x}$: we multiply by 1.
X: Top: $\csc x(\csc x-\cot x)=\csc^2x-\csc x\cot x$.
S: $\frac{d}{dx}(\csc x-\cot x)=-\csc x\cot x+\csc^2x$, exactly the numerator. So the integral is $\ln|\csc x-\cot x|+c$.
C: u3-integral-rules
X: $(\csc x)'=-\csc x\cot x$ and $(\cot x)'=-\csc^2x$.
X: $(\csc x-\cot x)'=-\csc x\cot x-(-\csc^2x)=\csc^2x-\csc x\cot x$.
X: $\displaystyle\int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+c$.
A: $\ln|\csc x-\cot x|+c$.

#Q 3.1 4(ii)
Q: Evaluate $\displaystyle\int\cot^2x\,dx$.
T: u3-trig-integrals
S: Use $\cot^2x=\csc^2x-1$.
C: f-trig-identities
X: $1+\cot^2x=\csc^2x$, so $\cot^2x=\csc^2x-1$.
S: $\int(\csc^2x-1)\,dx=-\cot x-x+c$.
X: $\dfrac{d}{dx}(-\cot x)=\csc^2x$, so $\displaystyle\int\csc^2x\,dx=-\cot x$.
X: $\displaystyle\int1\,dx=x$.
A: $-\cot x-x+c$.

#Q 3.1 4(iii)
Q: Evaluate $\displaystyle\int\sec^4x\,dx$.
T: u3-trig-integrals, u3-integral-rules
S: $\sec^4x=\sec^2x\cdot\sec^2x=\sec^2x\,(1+\tan^2x)=\sec^2x+\tan^2x\sec^2x$.
C: f-trig-identities
X: $1+\tan^2x=\sec^2x$.
X: Replace one of the two $\sec^2x$ factors: $\sec^2x(1+\tan^2x)$.
X: Multiply out: $\sec^2x+\tan^2x\sec^2x$.
S: $\int\sec^2x\,dx=\tan x$, and $\int\tan^2x\sec^2x\,dx=\dfrac{\tan^3x}3$ (a power of $\tan x$ times its derivative).
C: u3-integral-rules
X: $(\tan x)'=\sec^2x$, so $\displaystyle\int\sec^2x\,dx=\tan x$.
X: With $u=\tan x$, $du=\sec^2x\,dx$: $\displaystyle\int u^2\,du=\frac{u^3}3=\frac{\tan^3x}3$.
A: $\tan x+\frac{\tan^3x}{3}+c$.

#Q 3.1 4(iv)
Q: Evaluate $\displaystyle\int\sin x\cos7x\,dx$.
T: u3-trig-integrals, f-sum-product
S: $2\sin A\cos B=\sin(A+B)+\sin(A-B)$: $\ \sin x\cos7x=\tfrac12\left[\sin8x+\sin(-6x)\right]=\tfrac12\left[\sin8x-\sin6x\right]$.
C: f-sum-product
X: $A=x$, $B=7x$: $A+B=8x$ and $A-B=-6x$.
X: $\sin(-6x)=-\sin6x$ (sine is odd).
X: $\sin x\cos7x=\tfrac12(\sin8x-\sin6x)$.
S: Integrate: $\tfrac12\left[-\dfrac{\cos8x}8+\dfrac{\cos6x}6\right]+c$.
C: u3-integral-rules
X: $\displaystyle\int\sin kx\,dx=-\frac{\cos kx}{k}$.
X: $\displaystyle\int\sin8x\,dx=-\frac{\cos8x}8$; $\ \displaystyle\int\sin6x\,dx=-\frac{\cos6x}6$.
X: $\tfrac12\left(-\tfrac{\cos8x}8+\tfrac{\cos6x}6\right)=-\tfrac{\cos8x}{16}+\tfrac{\cos6x}{12}$.
A: $\frac{\cos6x}{12}-\frac{\cos8x}{16}+c$.

#Q 3.1 4(v)
Q: Evaluate $\displaystyle\int\frac{\cos^3x-\sin^3x}{\cos x-\sin x}\,dx$.
T: u3-trig-integrals, f-factor
S: Difference of cubes: $\cos^3x-\sin^3x=(\cos x-\sin x)(\cos^2x+\cos x\sin x+\sin^2x)$.
C: f-factor
X: $a^3-b^3=(a-b)(a^2+ab+b^2)$ with $a=\cos x$, $b=\sin x$.
S: Cancel: the integrand is $1+\sin x\cos x=1+\tfrac12\sin2x$.
C: f-compound
X: Cancel $(\cos x-\sin x)$: left with $\cos^2x+\cos x\sin x+\sin^2x$.
X: $\cos^2x+\sin^2x=1$, so it is $1+\sin x\cos x$.
X: $\sin2x=2\sin x\cos x\Rightarrow\sin x\cos x=\tfrac12\sin2x$.
S: $\int\left(1+\tfrac12\sin2x\right)dx=x-\tfrac14\cos2x+c$.
X: $\displaystyle\int1\,dx=x$.
X: $\displaystyle\int\tfrac12\sin2x\,dx=\tfrac12\cdot\left(-\frac{\cos2x}2\right)=-\tfrac14\cos2x$.
A: $x-\frac14\cos2x+c$ (equivalently $x+\frac12\sin^2x+c$).

#Q 3.1 4(vi)
Q: Evaluate $\displaystyle\int\frac{\cos2x}{\sin x+\cos x}\,dx$.
T: u3-trig-integrals, f-compound
S: $\cos2x=\cos^2x-\sin^2x=(\cos x-\sin x)(\cos x+\sin x)$.
C: f-compound
X: $\cos2x=\cos^2x-\sin^2x$ (double angle).
X: Difference of squares: $(\cos x-\sin x)(\cos x+\sin x)$.
S: Cancel $(\cos x+\sin x)$: $\int(\cos x-\sin x)\,dx=\sin x+\cos x+c$.
X: After cancelling, integrate $\cos x-\sin x$.
X: $\displaystyle\int\cos x\,dx=\sin x$ and $\displaystyle\int\sin x\,dx=-\cos x$, so $-\displaystyle\int\sin x\,dx=+\cos x$.
A: $\sin x+\cos x+c$.

#Q 3.1 4(vii)
Q: Evaluate $\displaystyle\int\sqrt{1-\cos2x}\,dx$.
T: u3-trig-integrals, f-compound
S: $1-\cos2x=2\sin^2x$, so $\sqrt{1-\cos2x}=\sqrt2\,|\sin x|$.
C: f-compound
X: $\cos2x=1-2\sin^2x\Rightarrow1-\cos2x=2\sin^2x$.
X: $\sqrt{2\sin^2x}=\sqrt2\sqrt{\sin^2x}=\sqrt2\,|\sin x|$.
S: Where $\sin x\ge0$: $\int\sqrt2\sin x\,dx=-\sqrt2\cos x+c$.
X: With $\sin x\ge0$, $|\sin x|=\sin x$.
X: $\sqrt2\displaystyle\int\sin x\,dx=\sqrt2(-\cos x)$.
A: $-\sqrt2\cos x+c$ (on intervals where $\sin x\ge0$).

#Q 3.1 4(viii)
Q: Evaluate $\displaystyle\int\frac{1}{1+\cos x}\,dx$.
T: u3-trig-integrals, f-compound
S: $1+\cos x=2\cos^2\dfrac x2$, so the integrand is $\tfrac12\sec^2\dfrac x2$.
C: f-compound
X: $\cos2\theta=2\cos^2\theta-1$; with $\theta=\tfrac x2$: $\cos x=2\cos^2\tfrac x2-1$.
X: So $1+\cos x=2\cos^2\tfrac x2$.
X: $\dfrac1{2\cos^2\frac x2}=\tfrac12\sec^2\tfrac x2$.
S: $\int\tfrac12\sec^2\dfrac x2\,dx=\tfrac12\cdot\dfrac{\tan\frac x2}{1/2}=\tan\dfrac x2+c$.
C: u3-integral-rules
X: $\dfrac{d}{dx}\tan\dfrac x2=\tfrac12\sec^2\dfrac x2$.
X: That is exactly the integrand, so the integral is $\tan\dfrac x2+c$.
A: $\tan\frac{x}{2}+c$.

#Q 3.1 4(ix)
Q: Evaluate $\displaystyle\int\frac{\sin2x}{\sqrt{1+\sin^2x}}\,dx$.
T: u3-integral-rules, u3-substitution
S: The derivative of $1+\sin^2x$ is $2\sin x\cos x=\sin2x$, the numerator.
C: u3-integral-rules
X: $\dfrac{d}{dx}(1+\sin^2x)=0+2\sin x\cdot\cos x$.
X: $2\sin x\cos x=\sin2x$.
S: So with $f=1+\sin^2x$: $\displaystyle\int f^{-1/2}f'\,dx=2\sqrt f+c$.
X: With $f=1+\sin^2x$ the integrand is $\dfrac{f'}{\sqrt f}=f^{-1/2}f'$.
X: $\displaystyle\int f^{-1/2}f'\,dx=\frac{f^{1/2}}{1/2}=2\sqrt f$.
A: $2\sqrt{1+\sin^2x}+c$.

#Q 3.1 4(x)
Q: Evaluate $\displaystyle\int\frac{1-\cos2x}{1+\cos2x}\,dx$.
T: u3-trig-integrals
S: $\dfrac{1-\cos2x}{1+\cos2x}=\dfrac{2\sin^2x}{2\cos^2x}=\tan^2x=\sec^2x-1$.
C: f-compound, f-trig-identities
X: $1-\cos2x=2\sin^2x$ and $1+\cos2x=2\cos^2x$.
X: $\dfrac{2\sin^2x}{2\cos^2x}=\tan^2x$.
X: $\tan^2x=\sec^2x-1$.
S: $\int(\sec^2x-1)\,dx=\tan x-x+c$.
X: $\displaystyle\int\sec^2x\,dx=\tan x$ and $\displaystyle\int1\,dx=x$.
A: $\tan x-x+c$.

#Q 3.2 1(i)
Q: Evaluate $\displaystyle\int x(7x^2+8)^9\,dx$ by a suitable substitution.
T: u3-substitution
S: Let $u=7x^2+8$; $du=14x\,dx\Rightarrow x\,dx=\dfrac{du}{14}$.
C: u3-substitution
X: The bracket's inside is $7x^2+8$; its derivative $14x$ contains the $x$ outside the bracket.
X: $u=7x^2+8\Rightarrow\dfrac{du}{dx}=14x\Rightarrow du=14x\,dx$.
X: So $x\,dx=\dfrac{du}{14}$.
S: $\dfrac1{14}\int u^9\,du=\dfrac{u^{10}}{140}+c$.
X: $\displaystyle\int(7x^2+8)^9\,x\,dx=\int u^9\cdot\frac{du}{14}$.
X: $\dfrac1{14}\cdot\dfrac{u^{10}}{10}=\dfrac{u^{10}}{140}$.
X: Put $u=7x^2+8$ back.
A: $\frac{(7x^2+8)^{10}}{140}+c$.

#Q 3.2 1(ii)
Q: Evaluate $\displaystyle\int\frac{x^2}{(x^3+2)^5}\,dx$.
T: u3-substitution
S: $u=x^3+2$, $du=3x^2\,dx$: $\ \dfrac13\int u^{-5}\,du=\dfrac13\cdot\dfrac{u^{-4}}{-4}+c$.
C: u3-substitution
X: $u=x^3+2\Rightarrow du=3x^2\,dx\Rightarrow x^2\,dx=\dfrac{du}3$.
X: $\dfrac{x^2}{(x^3+2)^5}\,dx=\dfrac1{u^5}\cdot\dfrac{du}3=\tfrac13u^{-5}\,du$.
X: $\displaystyle\int u^{-5}\,du=\frac{u^{-4}}{-4}$.
X: $\tfrac13\cdot\dfrac{u^{-4}}{-4}=-\dfrac{1}{12u^4}$.
A: $-\frac{1}{12(x^3+2)^4}+c$.

#Q 3.2 1(iv)
Q: Evaluate $\displaystyle\int\frac{(1+\sqrt x)^5}{\sqrt x}\,dx$.
T: u3-substitution
S: $u=1+\sqrt x$, $du=\dfrac{dx}{2\sqrt x}\Rightarrow\dfrac{dx}{\sqrt x}=2\,du$.
C: u3-substitution
X: $u=1+x^{1/2}\Rightarrow\dfrac{du}{dx}=\tfrac12x^{-1/2}=\dfrac1{2\sqrt x}$.
X: $du=\dfrac{dx}{2\sqrt x}\Rightarrow\dfrac{dx}{\sqrt x}=2\,du$.
S: $2\int u^5\,du=\dfrac{u^6}3+c$.
X: $(1+\sqrt x)^5\cdot\dfrac{dx}{\sqrt x}=u^5\cdot2\,du$.
X: $2\cdot\dfrac{u^6}6=\dfrac{u^6}3$.
A: $\frac{(1+\sqrt x)^6}{3}+c$.

#Q 3.2 1(vi)
Q: Evaluate $\displaystyle\int\frac{t^2-2t}{(t^3-3t^2+5)^4}\,dt$.
T: u3-substitution
S: $u=t^3-3t^2+5$, $du=(3t^2-6t)\,dt=3(t^2-2t)\,dt$.
C: u3-substitution
X: $u=t^3-3t^2+5\Rightarrow\dfrac{du}{dt}=3t^2-6t$.
X: $3t^2-6t=3(t^2-2t)$, so $(t^2-2t)\,dt=\dfrac{du}3$.
S: $\dfrac13\int u^{-4}\,du=\dfrac13\cdot\dfrac{u^{-3}}{-3}+c=-\dfrac{1}{9u^3}+c$.
X: $\displaystyle\int u^{-4}\cdot\frac{du}3=\frac13\cdot\frac{u^{-3}}{-3}$.
X: $=-\dfrac19u^{-3}=-\dfrac{1}{9u^3}$.
A: $-\frac{1}{9(t^3-3t^2+5)^3}+c$.

#Q 3.2 1(vii)
Q: Evaluate $\displaystyle\int\frac{\sec^2x}{\tan x\,\ln(\tan x)}\,dx$.
T: u3-substitution, u2-log-derivs
S: Let $u=\ln(\tan x)$; then $du=\dfrac{\sec^2x}{\tan x}\,dx$.
C: u3-substitution, u2-log-derivs
!:
X: $\dfrac{d}{dx}\ln(\tan x)=\dfrac{(\tan x)'}{\tan x}=\dfrac{\sec^2x}{\tan x}$.
X: So $du=\dfrac{\sec^2x}{\tan x}\,dx$, and the integrand is $\dfrac1u\,du$.
S: $\int\dfrac{du}{u}=\ln|u|+c$.
X: $\displaystyle\int\frac{du}u=\ln|u|$; put $u=\ln(\tan x)$ back.
A: $\ln|\ln(\tan x)|+c$.

#Q 3.2 1(ix)
Q: Evaluate $\displaystyle\int\frac{\tan^3x}{\sec^4x+\tan^4x}\,dx$.
T: u3-substitution, f-trig-ratios
S: Multiply top and bottom by $\cos^4x$: numerator $\tan^3x\cos^4x=\sin^3x\cos x$; denominator $1+\sin^4x$.
W: $\sec^4x\cos^4x=1$ and $\tan^4x\cos^4x=\sin^4x$.
!:
X: $\tan^3x\cos^4x=\dfrac{\sin^3x}{\cos^3x}\cdot\cos^4x=\sin^3x\cos x$.
X: $\sec^4x\cos^4x=\dfrac{1}{\cos^4x}\cdot\cos^4x=1$.
X: $\tan^4x\cos^4x=\dfrac{\sin^4x}{\cos^4x}\cdot\cos^4x=\sin^4x$.
S: Now $u=1+\sin^4x$, $du=4\sin^3x\cos x\,dx$: $\ \dfrac14\int\dfrac{du}{u}=\dfrac14\ln|u|+c$.
C: u3-substitution
X: $u=1+\sin^4x\Rightarrow du=4\sin^3x\cdot\cos x\,dx$ (chain rule).
X: So $\sin^3x\cos x\,dx=\dfrac{du}{4}$.
X: $\displaystyle\int\frac{1}{u}\cdot\frac{du}4=\frac14\ln|u|$; and $1+\sin^4x>0$.
A: $\frac14\ln(1+\sin^4x)+c$.

#Q 3.2 1(x)
Q: Evaluate $\displaystyle\int\frac{x}{1+x\tan x}\,dx$.
T: u3-substitution, u3-integral-rules
S: Multiply top and bottom by $\cos x$: $\displaystyle\int\frac{x\cos x}{\cos x+x\sin x}\,dx$.
!:
X: $x\tan x\cdot\cos x=x\sin x$, and $1\cdot\cos x=\cos x$.
X: Numerator: $x\cdot\cos x$.
S: $\frac{d}{dx}(\cos x+x\sin x)=-\sin x+\sin x+x\cos x=x\cos x$, the numerator.
C: u2-basic-rules
X: $(\cos x)'=-\sin x$.
X: $(x\sin x)'=1\cdot\sin x+x\cos x$ (product rule).
X: Sum: $-\sin x+\sin x+x\cos x=x\cos x$.
S: So the integral is $\ln|\cos x+x\sin x|+c$.
C: u3-integral-rules
X: The integrand has the form $\dfrac{f'}{f}$ with $f=\cos x+x\sin x$, so the integral is $\ln|f|$.
A: $\ln|\cos x+x\sin x|+c$.

#Q 3.2 1(xi)
Q: Evaluate $\displaystyle\int\frac{\ln(\sec x)}{\cot x}\,dx$.
T: u3-substitution
S: $\dfrac{1}{\cot x}=\tan x$, and $\dfrac{d}{dx}\ln(\sec x)=\tan x$.
C: u2-log-derivs
X: $\ln(\sec x)$: chain rule gives $\dfrac{(\sec x)'}{\sec x}=\dfrac{\sec x\tan x}{\sec x}=\tan x$.
X: Dividing by $\cot x$ is multiplying by $\tan x$.
S: With $u=\ln(\sec x)$, $du=\tan x\,dx$: $\int u\,du=\dfrac{u^2}2+c$.
C: u3-substitution
X: Integrand: $\ln(\sec x)\cdot\tan x\,dx=u\,du$.
X: $\displaystyle\int u\,du=\frac{u^2}{2}$.
X: $\ln(\sec x)=-\ln(\cos x)$, and squaring removes the minus sign.
A: $\frac{[\ln(\sec x)]^2}{2}+c=\frac{[\ln(\cos x)]^2}{2}+c$.

#Q 3.2 1(xii)
Q: Evaluate $\displaystyle\int\frac{\ln(\sin x)}{\tan x}\,dx$.
T: u3-substitution
S: $\dfrac1{\tan x}=\cot x=\dfrac{d}{dx}\ln(\sin x)$.
C: u2-log-derivs
X: $\dfrac{d}{dx}\ln(\sin x)=\dfrac{\cos x}{\sin x}=\cot x$.
S: $u=\ln(\sin x)$, $du=\cot x\,dx$: $\int u\,du=\dfrac{u^2}2+c$.
C: u3-substitution
X: $\dfrac{\ln(\sin x)}{\tan x}\,dx=\ln(\sin x)\cdot\cot x\,dx=u\,du$.
X: $\displaystyle\int u\,du=\frac{u^2}2$.
A: $\frac{[\ln(\sin x)]^2}{2}+c$.

#Q 3.2 1(xiii)
Q: Evaluate $\displaystyle\int\frac{e^{2x}}{(2+e^{2x})^2}\,dx$.
T: u3-substitution
S: $u=2+e^{2x}$, $du=2e^{2x}\,dx$: $\ \dfrac12\int u^{-2}\,du=-\dfrac{1}{2u}+c$.
C: u3-substitution
X: $u=2+e^{2x}\Rightarrow du=2e^{2x}\,dx\Rightarrow e^{2x}dx=\dfrac{du}2$.
X: $\dfrac12\displaystyle\int u^{-2}\,du=\frac12\cdot\frac{u^{-1}}{-1}=-\frac1{2u}$.
A: $-\frac{1}{2(2+e^{2x})}+c$.

#Q 3.2 2(i)
Q: Evaluate $\displaystyle\int\frac{e^x}{9-e^{2x}}\,dx$ by a change of variable.
T: u3-substitution, u3-special-forms
S: $u=e^x$, $du=e^x\,dx$: $\displaystyle\int\frac{du}{9-u^2}=\int\frac{du}{3^2-u^2}$.
C: u3-substitution
X: $u=e^x\Rightarrow du=e^x\,dx$, and $e^{2x}=(e^x)^2=u^2$.
X: $\dfrac{e^x\,dx}{9-e^{2x}}=\dfrac{du}{9-u^2}$.
S: Standard form with $a=3$: $\dfrac{1}{6}\ln\left|\dfrac{3+u}{3-u}\right|+c$.
C: u3-special-forms
X: $\displaystyle\int\frac{du}{a^2-u^2}=\frac1{2a}\ln\left|\frac{a+u}{a-u}\right|$.
X: $a=3$: $\dfrac{1}{2\cdot3}=\dfrac16$.
A: $\frac16\ln\left|\frac{3+e^x}{3-e^x}\right|+c$.

#Q 3.2 2(ii)
Q: Evaluate $\displaystyle\int\frac{\cos x}{\sin^2x-4}\,dx$.
T: u3-substitution, u3-special-forms
S: $u=\sin x$, $du=\cos x\,dx$: $\displaystyle\int\frac{du}{u^2-2^2}$.
C: u3-substitution
X: $u=\sin x\Rightarrow du=\cos x\,dx$.
X: $\sin^2x-4=u^2-4=u^2-2^2$.
S: $\displaystyle\int\frac{du}{u^2-a^2}=\frac{1}{2a}\ln\left|\frac{u-a}{u+a}\right|$ with $a=2$.
C: u3-special-forms
X: $a=2$: $\dfrac1{2a}=\dfrac14$.
X: $\dfrac14\ln\left|\dfrac{u-2}{u+2}\right|$ with $u=\sin x$.
A: $\frac14\ln\left|\frac{\sin x-2}{\sin x+2}\right|+c$.

#Q 3.2 2(iii)
Q: Evaluate $\displaystyle\int\frac{e^x}{1+e^{2x}}\,dx$.
T: u3-substitution, u3-special-forms
S: $u=e^x$: $\displaystyle\int\frac{du}{1+u^2}=\tan^{-1}u+c$.
C: u3-substitution, u3-special-forms
X: $u=e^x$, $du=e^x\,dx$, $e^{2x}=u^2$.
X: $\displaystyle\int\frac{du}{1+u^2}=\tan^{-1}u$, because $(\tan^{-1}u)'=\dfrac1{1+u^2}$.
A: $\tan^{-1}(e^x)+c$.

#Q 3.2 2(iv)
Q: Evaluate $\displaystyle\int\frac{1}{x\sqrt{4-(\ln x)^2}}\,dx$.
T: u3-substitution, u3-special-forms
S: $u=\ln x$, $du=\dfrac{dx}{x}$: $\displaystyle\int\frac{du}{\sqrt{2^2-u^2}}=\sin^{-1}\frac u2+c$.
C: u3-substitution, u3-special-forms
X: $u=\ln x\Rightarrow du=\dfrac1x\,dx$.
X: $\dfrac{dx}{x\sqrt{4-(\ln x)^2}}=\dfrac{du}{\sqrt{4-u^2}}$.
X: $\displaystyle\int\frac{du}{\sqrt{a^2-u^2}}=\sin^{-1}\frac ua$ with $a=2$.
A: $\sin^{-1}\left(\frac{\ln x}{2}\right)+c$.

#Q 3.2 2(vi)
Q: Evaluate $\displaystyle\int\frac{dx}{x\sqrt{3x^2-12}}$.
T: u3-special-forms
S: Take out $\sqrt3$: $\sqrt{3x^2-12}=\sqrt3\sqrt{x^2-4}$, so the integral is $\dfrac{1}{\sqrt3}\displaystyle\int\frac{dx}{x\sqrt{x^2-2^2}}$.
C: f-surds
X: $3x^2-12=3(x^2-4)$.
X: $\sqrt{3(x^2-4)}=\sqrt3\,\sqrt{x^2-4}$.
X: $\dfrac1{\sqrt3}$ is a constant, so it moves outside the integral.
S: $\displaystyle\int\frac{dx}{x\sqrt{x^2-a^2}}=\frac1a\sec^{-1}\frac xa$ with $a=2$: $\ \dfrac{1}{\sqrt3}\cdot\dfrac12\sec^{-1}\dfrac x2+c$.
C: u3-special-forms
X: Standard form with $a=2$: $\displaystyle\int\frac{dx}{x\sqrt{x^2-4}}=\frac12\sec^{-1}\frac x2$.
X: Multiply by $\dfrac1{\sqrt3}$: $\dfrac{1}{2\sqrt3}\sec^{-1}\dfrac x2$.
A: $\frac{1}{2\sqrt3}\sec^{-1}\frac{x}{2}+c$ $\left(=\frac{1}{2\sqrt3}\tan^{-1}\frac{\sqrt{x^2-4}}{2}+c\ \text{for } x>2\right)$.

#Q 3.2 2(vii)
Q: Evaluate $\displaystyle\int\frac{x^2}{x^2+a^2}\,dx$.
T: u3-special-forms, f-fractions
S: $\dfrac{x^2}{x^2+a^2}=\dfrac{(x^2+a^2)-a^2}{x^2+a^2}=1-\dfrac{a^2}{x^2+a^2}$.
C: f-fractions
X: Add and subtract $a^2$ on top: $x^2=(x^2+a^2)-a^2$.
X: $\dfrac{x^2+a^2}{x^2+a^2}-\dfrac{a^2}{x^2+a^2}=1-\dfrac{a^2}{x^2+a^2}$.
S: $\int\left(1-\dfrac{a^2}{x^2+a^2}\right)dx=x-a^2\cdot\dfrac1a\tan^{-1}\dfrac xa+c$.
C: u3-special-forms
X: $\displaystyle\int1\,dx=x$.
X: $\displaystyle\int\frac{dx}{x^2+a^2}=\frac1a\tan^{-1}\frac xa$.
X: $a^2\cdot\dfrac1a=a$.
A: $x-a\tan^{-1}\frac{x}{a}+c$.

#Q 3.2 2(viii)
Q: Evaluate $\displaystyle\int\frac{1}{x\left[1+(\ln x)^2\right]}\,dx$.
T: u3-substitution, u3-special-forms
S: $u=\ln x$, $du=\dfrac{dx}x$: $\displaystyle\int\frac{du}{1+u^2}=\tan^{-1}u+c$.
C: u3-substitution
X: $u=\ln x\Rightarrow du=\dfrac{dx}{x}$.
X: $\dfrac{dx}{x\,[1+(\ln x)^2]}=\dfrac{du}{1+u^2}$.
X: $\displaystyle\int\frac{du}{1+u^2}=\tan^{-1}u$.
A: $\tan^{-1}(\ln x)+c$.

#Q 3.2 2(x)
Q: Evaluate $\displaystyle\int\frac{dx}{(1+x^2)^{3/2}}$.
T: u3-trig-substitution
S: Put $x=\tan\theta$: $dx=\sec^2\theta\,d\theta$ and $(1+\tan^2\theta)^{3/2}=\sec^3\theta$.
C: u3-trig-substitution
X: $x=\tan\theta\Rightarrow\dfrac{dx}{d\theta}=\sec^2\theta$.
X: $1+x^2=1+\tan^2\theta=\sec^2\theta$.
X: $(\sec^2\theta)^{3/2}=\sec^3\theta$.
S: $\displaystyle\int\frac{\sec^2\theta}{\sec^3\theta}\,d\theta=\int\cos\theta\,d\theta=\sin\theta+c$.
X: $\dfrac{\sec^2\theta}{\sec^3\theta}=\dfrac1{\sec\theta}=\cos\theta$.
X: $\displaystyle\int\cos\theta\,d\theta=\sin\theta$.
S: From $\tan\theta=\dfrac x1$: opposite $x$, adjacent $1$, hypotenuse $\sqrt{1+x^2}$, so $\sin\theta=\dfrac{x}{\sqrt{1+x^2}}$.
C: f-pythagoras
X: Right triangle with $\tan\theta=\dfrac{\text{opposite}}{\text{adjacent}}=\dfrac x1$.
X: Hypotenuse $=\sqrt{x^2+1^2}=\sqrt{1+x^2}$ (Pythagoras).
X: $\sin\theta=\dfrac{\text{opposite}}{\text{hypotenuse}}=\dfrac{x}{\sqrt{1+x^2}}$.
A: $\frac{x}{\sqrt{1+x^2}}+c$.

#Q 3.2 2(xii)
Q: Evaluate $\displaystyle\int\sqrt{\frac{1+x}{1-x}}\,dx$.
T: u3-special-forms, u3-integral-rules
S: Multiply inside the root by $\frac{1+x}{1+x}$: $\sqrt{\dfrac{(1+x)^2}{1-x^2}}=\dfrac{1+x}{\sqrt{1-x^2}}$.
!:
X: $\dfrac{1+x}{1-x}\cdot\dfrac{1+x}{1+x}=\dfrac{(1+x)^2}{(1-x)(1+x)}=\dfrac{(1+x)^2}{1-x^2}$.
X: $\sqrt{(1+x)^2}=1+x$ (positive, since $-1<x<1$).
S: Split: $\displaystyle\int\frac{dx}{\sqrt{1-x^2}}+\int\frac{x\,dx}{\sqrt{1-x^2}}=\sin^{-1}x-\sqrt{1-x^2}+c$.
W: $\int\frac{x}{\sqrt{1-x^2}}dx=-\frac12\int(1-x^2)^{-1/2}(-2x)\,dx=-\sqrt{1-x^2}$.
C: u3-special-forms, u3-integral-rules
X: $\dfrac{1+x}{\sqrt{1-x^2}}=\dfrac{1}{\sqrt{1-x^2}}+\dfrac{x}{\sqrt{1-x^2}}$.
X: $\displaystyle\int\frac{dx}{\sqrt{1-x^2}}=\sin^{-1}x$.
X: For the second, $f=1-x^2$ has $f'=-2x$: $x=-\tfrac12f'$, so $\displaystyle\int\frac{x}{\sqrt f}dx=-\frac12\cdot2\sqrt f=-\sqrt{1-x^2}$.
A: $\sin^{-1}x-\sqrt{1-x^2}+c$.

#Q 3.3 1
Q: Evaluate $\displaystyle\int\ln x\,dx$.
T: u3-by-parts
S: Write it as $\int\ln x\cdot1\,dx$ with $u=\ln x$, $dv=dx$, so $du=\dfrac{dx}x$, $v=x$.
C: u3-by-parts
X: By parts: $\displaystyle\int u\,dv=uv-\int v\,du$.
X: $u=\ln x\Rightarrow du=\dfrac1x\,dx$.
X: $dv=1\,dx\Rightarrow v=x$.
S: $x\ln x-\int x\cdot\dfrac1x\,dx=x\ln x-x+c$.
X: $uv=x\ln x$.
X: $\displaystyle\int v\,du=\int x\cdot\frac1x\,dx=\int1\,dx=x$.
A: $x\ln x-x+c$.

#Q 3.3 2
Q: Evaluate $\displaystyle\int x^7\ln x\,dx$.
T: u3-by-parts
S: LIATE: $u=\ln x$, $dv=x^7dx$, $v=\dfrac{x^8}8$.
C: u3-by-parts
X: LIATE puts Logarithms before Algebraic, so $u=\ln x$ (it gets simpler when differentiated).
X: $du=\dfrac1x\,dx$; $\ dv=x^7dx\Rightarrow v=\dfrac{x^8}8$.
S: $\dfrac{x^8}8\ln x-\int\dfrac{x^8}8\cdot\dfrac1x\,dx=\dfrac{x^8\ln x}8-\dfrac{x^8}{64}+c$.
X: $uv=\dfrac{x^8}8\ln x$.
X: $\displaystyle\int\frac{x^8}8\cdot\frac1x\,dx=\frac18\int x^7\,dx=\frac18\cdot\frac{x^8}8=\frac{x^8}{64}$.
A: $\frac{x^8\ln x}{8}-\frac{x^8}{64}+c$.

#Q 3.3 3
Q: Evaluate $\displaystyle\int x\cos2x\,dx$.
T: u3-by-parts
S: $u=x$, $dv=\cos2x\,dx$, $v=\dfrac{\sin2x}2$.
C: u3-by-parts
X: $u=x\Rightarrow du=dx$.
X: $dv=\cos2x\,dx\Rightarrow v=\dfrac{\sin2x}2$.
S: $\dfrac{x\sin2x}2-\int\dfrac{\sin2x}2\,dx=\dfrac{x\sin2x}2+\dfrac{\cos2x}4+c$.
X: $uv=\dfrac{x\sin2x}2$.
X: $\displaystyle\int\frac{\sin2x}2\,dx=\frac12\cdot\left(-\frac{\cos2x}2\right)=-\frac{\cos2x}4$.
X: Subtracting a negative gives $+\dfrac{\cos2x}4$.
A: $\frac{x\sin2x}{2}+\frac{\cos2x}{4}+c$.

#Q 3.3 4
Q: Evaluate $\displaystyle\int\frac{x}{\sin^2x}\,dx$.
T: u3-by-parts, u3-standard-integrals
S: $\dfrac{x}{\sin^2x}=x\csc^2x$. Take $u=x$, $dv=\csc^2x\,dx$, $v=-\cot x$.
C: u3-by-parts
X: $\dfrac1{\sin^2x}=\csc^2x$.
X: $\displaystyle\int\csc^2x\,dx=-\cot x$, because $(\cot x)'=-\csc^2x$.
S: $-x\cot x+\int\cot x\,dx=-x\cot x+\ln|\sin x|+c$.
C: u3-standard-integrals
X: $uv=x(-\cot x)=-x\cot x$.
X: $-\displaystyle\int v\,du=-\int(-\cot x)\,dx=+\int\cot x\,dx$.
X: $\displaystyle\int\cot x\,dx=\int\frac{\cos x}{\sin x}dx=\ln|\sin x|$ (top is the derivative of the bottom).
A: $-x\cot x+\ln|\sin x|+c$.

#Q 3.3 5
Q: Evaluate $\displaystyle\int xe^{2x}\,dx$.
T: u3-by-parts
S: $u=x$, $dv=e^{2x}dx$, $v=\dfrac{e^{2x}}2$.
C: u3-by-parts
X: $u=x\Rightarrow du=dx$.
X: $dv=e^{2x}dx\Rightarrow v=\dfrac{e^{2x}}2$.
S: $\dfrac{xe^{2x}}2-\int\dfrac{e^{2x}}2\,dx=\dfrac{xe^{2x}}2-\dfrac{e^{2x}}4+c$.
X: $\displaystyle\int\frac{e^{2x}}2\,dx=\frac12\cdot\frac{e^{2x}}2=\frac{e^{2x}}4$.
X: Check: $\left(\tfrac{xe^{2x}}2-\tfrac{e^{2x}}4\right)'=\tfrac{e^{2x}}2+xe^{2x}-\tfrac{e^{2x}}2=xe^{2x}$ ✓.
A: $\frac{xe^{2x}}{2}-\frac{e^{2x}}{4}+c$.

#Q 3.3 6
Q: Evaluate $\displaystyle\int x^2e^{ax}\,dx$.
T: u3-by-parts
S: First round: $u=x^2$, $dv=e^{ax}dx$: $\ \dfrac{x^2e^{ax}}a-\dfrac2a\int xe^{ax}\,dx$.
C: u3-by-parts
X: $u=x^2\Rightarrow du=2x\,dx$; $\ dv=e^{ax}dx\Rightarrow v=\dfrac{e^{ax}}a$.
X: $uv=\dfrac{x^2e^{ax}}a$; $\ \displaystyle\int v\,du=\int\frac{e^{ax}}a\cdot2x\,dx=\frac2a\int xe^{ax}\,dx$.
S: Second round on $\int xe^{ax}dx=\dfrac{xe^{ax}}a-\dfrac{e^{ax}}{a^2}$.
X: $u=x\Rightarrow du=dx$; $\ v=\dfrac{e^{ax}}a$.
X: $\displaystyle\int xe^{ax}dx=\frac{xe^{ax}}a-\int\frac{e^{ax}}a\,dx=\frac{xe^{ax}}a-\frac{e^{ax}}{a^2}$.
S: Combine: $\dfrac{x^2e^{ax}}a-\dfrac{2xe^{ax}}{a^2}+\dfrac{2e^{ax}}{a^3}+c$.
W: The tabular method gives the same: derivatives $x^2,2x,2$ against integrals $\frac{e^{ax}}a,\frac{e^{ax}}{a^2},\frac{e^{ax}}{a^3}$ with signs $+,-,+$.
X: $-\dfrac2a\left(\dfrac{xe^{ax}}a-\dfrac{e^{ax}}{a^2}\right)=-\dfrac{2xe^{ax}}{a^2}+\dfrac{2e^{ax}}{a^3}$.
X: Add the first part $\dfrac{x^2e^{ax}}{a}$ and take out $e^{ax}$.
A: $e^{ax}\left(\frac{x^2}{a}-\frac{2x}{a^2}+\frac{2}{a^3}\right)+c$.

#Q 3.3 7
Q: Evaluate $\displaystyle\int x\tan^2x\,dx$.
T: u3-by-parts, u3-trig-integrals
S: $\tan^2x=\sec^2x-1$: the integral is $\int x\sec^2x\,dx-\int x\,dx$.
C: f-trig-identities
X: $\tan^2x=\sec^2x-1$, so $x\tan^2x=x\sec^2x-x$.
S: By parts ($u=x$, $v=\tan x$): $\int x\sec^2x\,dx=x\tan x-\int\tan x\,dx=x\tan x-\ln|\sec x|$.
C: u3-by-parts
X: $u=x$, $du=dx$; $\ dv=\sec^2x\,dx$, $v=\tan x$.
X: $\displaystyle\int\tan x\,dx=\int\frac{\sin x}{\cos x}dx=-\ln|\cos x|=\ln|\sec x|$.
S: Total: $x\tan x-\ln|\sec x|-\dfrac{x^2}2+c$.
X: $\displaystyle\int x\,dx=\frac{x^2}2$, subtracted.
A: $x\tan x-\ln|\sec x|-\frac{x^2}{2}+c$.

#Q 3.3 8
Q: Evaluate $\displaystyle\int\ln(\sin x)\cos x\,dx$.
T: u3-substitution, u3-by-parts
S: Substitute $u=\sin x$, $du=\cos x\,dx$: $\int\ln u\,du$.
C: u3-substitution
X: $u=\sin x\Rightarrow du=\cos x\,dx$.
X: $\ln(\sin x)\cos x\,dx=\ln u\,du$.
S: $\int\ln u\,du=u\ln u-u+c$ (by parts).
C: u3-by-parts
X: By parts with $\ln u$ and $dv=du$: $u\ln u-\displaystyle\int u\cdot\frac1u\,du=u\ln u-u$.
X: Put $u=\sin x$ back.
A: $\sin x\,\ln(\sin x)-\sin x+c$.

#Q 3.3 9
Q: Evaluate $\displaystyle\int e^x\ln(1+e^x)\,dx$.
T: u3-substitution, u3-by-parts
S: $u=1+e^x$, $du=e^x\,dx$: $\int\ln u\,du=u\ln u-u$.
C: u3-substitution, u3-by-parts
X: $u=1+e^x\Rightarrow du=e^x\,dx$.
X: $e^x\ln(1+e^x)\,dx=\ln u\,du$.
X: $\displaystyle\int\ln u\,du=u\ln u-u$ (Q1 of this exercise).
S: $=(1+e^x)\ln(1+e^x)-(1+e^x)+c=(1+e^x)\ln(1+e^x)-e^x+c'$ (the $-1$ joins the constant).
X: $u\ln u-u=(1+e^x)\ln(1+e^x)-1-e^x$.
X: $-1$ is a constant, so it is absorbed into $c$.
A: $(1+e^x)\ln(1+e^x)-e^x+c$.

#Q 3.3 10
Q: Evaluate $\displaystyle\int(2x^3+2x)e^{x^2}\,dx$.
T: u3-substitution, u3-ex-pattern
S: $(2x^3+2x)e^{x^2}=(x^2+1)e^{x^2}\cdot2x$. Put $u=x^2$, $du=2x\,dx$: $\int(u+1)e^u\,du$.
C: u3-substitution
X: $2x^3+2x=2x(x^2+1)$.
X: $u=x^2\Rightarrow du=2x\,dx$, and $x^2+1=u+1$.
X: $(x^2+1)e^{x^2}\cdot2x\,dx=(u+1)e^u\,du$.
S: $(u+1)$ is a function plus its derivative pattern: $\int e^u[u+1]\,du=ue^u+c$.
C: u3-ex-pattern
X: With $f(u)=u$: $f'(u)=1$, so $u+1=f+f'$.
X: $\displaystyle\int e^u(f+f')\,du=e^uf=ue^u$, because $(ue^u)'=e^u+ue^u$.
X: Put $u=x^2$ back: $x^2e^{x^2}$.
A: $x^2e^{x^2}+c$.

#Q 3.3 12
Q: Evaluate $\displaystyle\int\frac{x}{1+\cos x}\,dx$.
T: u3-by-parts, u3-trig-integrals
S: $1+\cos x=2\cos^2\dfrac x2$, so the integrand is $\tfrac12x\sec^2\dfrac x2$.
C: f-compound
X: $\cos x=2\cos^2\tfrac x2-1\Rightarrow1+\cos x=2\cos^2\tfrac x2$.
X: $\dfrac{x}{2\cos^2\frac x2}=\tfrac12x\sec^2\tfrac x2$.
S: By parts: $u=x$, $dv=\tfrac12\sec^2\frac x2\,dx$, $v=\tan\frac x2$: $\ x\tan\dfrac x2-\int\tan\dfrac x2\,dx$.
C: u3-by-parts
X: $\dfrac{d}{dx}\tan\dfrac x2=\tfrac12\sec^2\dfrac x2$, so $v=\tan\dfrac x2$.
X: $u=x$, $du=dx$: $uv-\displaystyle\int v\,du=x\tan\frac x2-\int\tan\frac x2\,dx$.
S: $\int\tan\dfrac x2\,dx=2\ln\left|\sec\dfrac x2\right|$.
X: $\displaystyle\int\tan kx\,dx=\frac1k\ln|\sec kx|$ with $k=\tfrac12$.
X: $\dfrac{1}{1/2}=2$, so it is $2\ln\left|\sec\tfrac x2\right|$.
A: $x\tan\frac{x}{2}-2\ln\left|\sec\frac{x}{2}\right|+c$.

#Q 3.3 13
Q: Evaluate $\displaystyle\int\frac{x}{1-\sin x}\,dx$.
T: u3-by-parts, u3-trig-integrals
S: $\dfrac{1}{1-\sin x}=\dfrac{1+\sin x}{1-\sin^2x}=\dfrac{1+\sin x}{\cos^2x}=\sec^2x+\sec x\tan x$.
C: f-trig-identities
!:
X: Multiply top and bottom by $1+\sin x$: bottom $(1-\sin x)(1+\sin x)=1-\sin^2x=\cos^2x$.
X: $\dfrac{1+\sin x}{\cos^2x}=\dfrac1{\cos^2x}+\dfrac{\sin x}{\cos x}\cdot\dfrac1{\cos x}$.
X: $=\sec^2x+\tan x\sec x$.
S: By parts with $u=x$, $v=\tan x+\sec x$: $\ x(\tan x+\sec x)-\int(\tan x+\sec x)\,dx$.
C: u3-by-parts
X: $\displaystyle\int(\sec^2x+\sec x\tan x)\,dx=\tan x+\sec x$, so $v=\tan x+\sec x$.
X: $u=x$, $du=dx$.
S: $\int\tan x\,dx=\ln|\sec x|$ and $\int\sec x\,dx=\ln|\sec x+\tan x|$.
C: u3-standard-integrals
X: $\displaystyle\int\tan x\,dx=\ln|\sec x|$.
X: $\displaystyle\int\sec x\,dx=\ln|\sec x+\tan x|$.
X: Both are subtracted: $-\ln|\sec x|-\ln|\sec x+\tan x|$.
A: $x\tan x+x\sec x-\ln|\sec x|-\ln|\sec x+\tan x|+c$.

#Q 3.3 14
Q: Evaluate $\displaystyle\int\frac{x\cos x-\sin x}{x^2}\,dx$.
T: u2-basic-rules, u3-antiderivative
S: Recognise a quotient-rule derivative: $\dfrac{d}{dx}\left(\dfrac{\sin x}{x}\right)=\dfrac{x\cos x-\sin x}{x^2}$.
C: u2-basic-rules
X: Quotient rule on $\dfrac{\sin x}{x}$: $\dfrac{(\sin x)'x-\sin x\,(x)'}{x^2}=\dfrac{x\cos x-\sin x}{x^2}$.
X: That is exactly the integrand.
S: So the integral is $\dfrac{\sin x}{x}+c$.
X: Integration undoes differentiation: $\displaystyle\int f'(x)\,dx=f(x)+c$.
A: $\frac{\sin x}{x}+c$.

#Q 3.3 17
Q: Evaluate $\displaystyle\int e^x\left(\frac{1-x}{1+x^2}\right)^2dx$.
T: u3-ex-pattern
S: Expand: $\left(\dfrac{1-x}{1+x^2}\right)^2=\dfrac{1+x^2-2x}{(1+x^2)^2}=\dfrac{1}{1+x^2}-\dfrac{2x}{(1+x^2)^2}$.
C: f-expand
X: $(1-x)^2=1-2x+x^2$ and $\left(1+x^2\right)^2$ stays below.
X: Rearrange the top: $1-2x+x^2=(1+x^2)-2x$.
X: $\dfrac{1+x^2}{(1+x^2)^2}-\dfrac{2x}{(1+x^2)^2}=\dfrac1{1+x^2}-\dfrac{2x}{(1+x^2)^2}$.
S: With $f=\dfrac1{1+x^2}$, $f'=-\dfrac{2x}{(1+x^2)^2}$: the bracket is $f+f'$.
C: u3-ex-pattern
!:
X: $f=(1+x^2)^{-1}\Rightarrow f'=-(1+x^2)^{-2}\cdot2x=-\dfrac{2x}{(1+x^2)^2}$.
X: So the bracket is $f+f'$.
S: $\int e^x(f+f')\,dx=e^xf+c$.
X: $(e^xf)'=e^xf+e^xf'=e^x(f+f')$, so $\displaystyle\int e^x(f+f')\,dx=e^xf$.
X: $e^xf=\dfrac{e^x}{1+x^2}$.
A: $\frac{e^x}{1+x^2}+c$.

#Q 3.3 18
Q: Evaluate $\displaystyle\int\frac{e^{\tan^{-1}x}}{(1+x^2)^2}\,dx$.
T: u3-substitution, u3-cyclic-parts, f-compound
S: Let $t=\tan^{-1}x$: $x=\tan t$, $dx=\sec^2t\,dt$, $1+x^2=\sec^2t$. The integral becomes $\displaystyle\int\frac{e^t\sec^2t}{\sec^4t}dt=\int e^t\cos^2t\,dt$.
C: u3-substitution
X: $t=\tan^{-1}x\Rightarrow x=\tan t$, so $\dfrac{dx}{dt}=\sec^2t$.
X: $1+x^2=1+\tan^2t=\sec^2t$, so $(1+x^2)^2=\sec^4t$.
X: $\dfrac{e^t\sec^2t}{\sec^4t}=\dfrac{e^t}{\sec^2t}=e^t\cos^2t$.
S: $\cos^2t=\tfrac12(1+\cos2t)$: $\ \tfrac12\int e^t\,dt+\tfrac12\int e^t\cos2t\,dt$.
C: f-compound
X: $\cos2t=2\cos^2t-1\Rightarrow\cos^2t=\tfrac12(1+\cos2t)$.
X: $e^t\cos^2t=\tfrac12e^t+\tfrac12e^t\cos2t$.
S: Cyclic parts: $\int e^t\cos2t\,dt=\dfrac{e^t(\cos2t+2\sin2t)}{5}$.
D: Let $J=\int e^t\cos2t\,dt$. Parts twice (trig part as $u$): $J=e^t\cos2t+2\int e^t\sin2t\,dt=e^t\cos2t+2\left[e^t\sin2t-2J\right]$, so $5J=e^t(\cos2t+2\sin2t)$.
C: u3-cyclic-parts
!:
X: First parts ($u=\cos2t$, $dv=e^tdt$): $J=e^t\cos2t+2\displaystyle\int e^t\sin2t\,dt$.
X: Second parts ($u=\sin2t$): $\displaystyle\int e^t\sin2t\,dt=e^t\sin2t-2J$.
X: $J=e^t\cos2t+2e^t\sin2t-4J\Rightarrow5J=e^t(\cos2t+2\sin2t)$.
S: So the integral is $\dfrac{e^t}2+\dfrac{e^t(\cos2t+2\sin2t)}{10}$. Back to $x$: $\cos2t=\dfrac{1-x^2}{1+x^2}$, $\sin2t=\dfrac{2x}{1+x^2}$.
C: f-compound
X: $\tfrac12\displaystyle\int e^t\,dt=\tfrac12e^t$ and $\tfrac12J=\dfrac{e^t(\cos2t+2\sin2t)}{10}$.
X: With $\tan t=x$: $\cos2t=\dfrac{1-\tan^2t}{1+\tan^2t}=\dfrac{1-x^2}{1+x^2}$ and $\sin2t=\dfrac{2\tan t}{1+\tan^2t}=\dfrac{2x}{1+x^2}$.
S: $e^t\left[\dfrac12+\dfrac{1-x^2+4x}{10(1+x^2)}\right]=\dfrac{e^t\,(5+5x^2+1-x^2+4x)}{10(1+x^2)}=\dfrac{e^{\tan^{-1}x}(2x^2+2x+3)}{5(1+x^2)}$.
X: $\cos2t+2\sin2t=\dfrac{1-x^2+4x}{1+x^2}$.
X: Common denominator $10(1+x^2)$: $\dfrac12=\dfrac{5(1+x^2)}{10(1+x^2)}$.
X: Top: $5+5x^2+1-x^2+4x=4x^2+4x+6=2(2x^2+2x+3)$; divide top and bottom by 2.
A: $\frac{e^{\tan^{-1}x}\,(2x^2+2x+3)}{5(1+x^2)}+c$.

#Q 3.3 19
Q: Evaluate $\displaystyle\int\sin^{-1}x\,dx$.
T: u3-by-parts
S: $u=\sin^{-1}x$, $dv=dx$: $\ x\sin^{-1}x-\displaystyle\int\frac{x}{\sqrt{1-x^2}}\,dx$.
C: u3-by-parts
X: $u=\sin^{-1}x\Rightarrow du=\dfrac{dx}{\sqrt{1-x^2}}$.
X: $dv=dx\Rightarrow v=x$.
X: $uv-\displaystyle\int v\,du=x\sin^{-1}x-\int\frac{x\,dx}{\sqrt{1-x^2}}$.
S: $\displaystyle\int\frac{x}{\sqrt{1-x^2}}dx=-\sqrt{1-x^2}$.
C: u3-integral-rules
X: $f=1-x^2$, $f'=-2x$, so $x=-\tfrac12f'$.
X: $\displaystyle\int\frac{x}{\sqrt f}dx=-\frac12\int f^{-1/2}f'\,dx=-\frac12\cdot2\sqrt f=-\sqrt{1-x^2}$.
X: Subtracting it gives $+\sqrt{1-x^2}$.
A: $x\sin^{-1}x+\sqrt{1-x^2}+c$.

#Q 3.3 21
Q: Evaluate $\displaystyle\int\csc^3x\,dx$.
T: u3-cyclic-parts, u3-standard-integrals
S: Let $I=\int\csc x\cdot\csc^2x\,dx$ with $u=\csc x$, $dv=\csc^2x\,dx$, $v=-\cot x$.
C: u3-by-parts
X: $\csc^3x=\csc x\cdot\csc^2x$.
X: $u=\csc x\Rightarrow du=-\csc x\cot x\,dx$.
X: $dv=\csc^2x\,dx\Rightarrow v=-\cot x$.
S: $I=-\csc x\cot x-\int\csc x\cot^2x\,dx=-\csc x\cot x-\int\csc x(\csc^2x-1)\,dx$.
C: f-trig-identities
X: $uv=-\csc x\cot x$.
X: $v\,du=(-\cot x)(-\csc x\cot x)\,dx=\csc x\cot^2x\,dx$.
X: $\cot^2x=\csc^2x-1$, so $\csc x\cot^2x=\csc^3x-\csc x$.
S: $I=-\csc x\cot x-I+\int\csc x\,dx$, so $2I=-\csc x\cot x+\ln|\csc x-\cot x|$.
C: u3-cyclic-parts
!:
X: $I=-\csc x\cot x-\displaystyle\int\csc^3x\,dx+\int\csc x\,dx=-\csc x\cot x-I+\int\csc x\,dx$.
X: Add $I$ to both sides: $2I=-\csc x\cot x+\ln|\csc x-\cot x|$.
X: Divide by 2.
A: $-\frac12\csc x\cot x+\frac12\ln|\csc x-\cot x|+c$.

#Q 3.3 22
Q: Evaluate $\displaystyle\int e^{5x}(x^5+x^4+1)\,dx$.
T: u3-ex-pattern
S: Look for $f$ with $5f+f'=x^5+x^4+1$. Try $f=\dfrac{x^5+1}{5}$: $5f=x^5+1$ and $f'=x^4$. ✓
C: u3-ex-pattern
!:
X: $(e^{5x}f)'=5e^{5x}f+e^{5x}f'=e^{5x}(5f+f')$.
X: So we need $5f+f'=x^5+x^4+1$.
X: $f=\dfrac{x^5+1}5$: $5f=x^5+1$ and $f'=\dfrac{5x^4}5=x^4$. Sum: $x^5+x^4+1$ ✓.
S: So $\int e^{5x}(5f+f')\,dx=e^{5x}f+c$.
X: $e^{5x}f=e^{5x}\cdot\dfrac{x^5+1}5$.
A: $\frac{e^{5x}(x^5+1)}{5}+c$.

#Q 3.3 24
Q: Evaluate $\displaystyle\int e^{3x}(\sin x-3\cos3x)\,dx$.
T: u3-cyclic-parts
S: Split: $\int e^{3x}\sin x\,dx-3\int e^{3x}\cos3x\,dx$.
X: $e^{3x}(\sin x-3\cos3x)=e^{3x}\sin x-3e^{3x}\cos3x$.
S: $I_1=\int e^{3x}\sin x\,dx$: parts twice gives $I_1=\dfrac{e^{3x}(3\sin x-\cos x)}{10}$.
D: $I_1=-e^{3x}\cos x+3\int e^{3x}\cos x\,dx=-e^{3x}\cos x+3\left[e^{3x}\sin x-3I_1\right]$, so $10I_1=e^{3x}(3\sin x-\cos x)$.
C: u3-cyclic-parts
X: Parts with $u=e^{3x}$, $dv=\sin x\,dx$: $I_1=-e^{3x}\cos x+3\displaystyle\int e^{3x}\cos x\,dx$.
X: Again: $\displaystyle\int e^{3x}\cos x\,dx=e^{3x}\sin x-3I_1$.
X: $I_1=-e^{3x}\cos x+3e^{3x}\sin x-9I_1\Rightarrow10I_1=e^{3x}(3\sin x-\cos x)$.
S: $I_2=\int e^{3x}\cos3x\,dx=\dfrac{e^{3x}(\cos3x+\sin3x)}{6}$.
D: $I_2=\frac{e^{3x}\sin3x}{3}-\int e^{3x}\sin3x\,dx=\frac{e^{3x}\sin3x}3-\left[-\frac{e^{3x}\cos3x}3+I_2\right]$, so $2I_2=\frac{e^{3x}(\sin3x+\cos3x)}{3}$.
C: u3-cyclic-parts
X: Parts with $u=e^{3x}$, $dv=\cos3x\,dx$: $I_2=\dfrac{e^{3x}\sin3x}3-\displaystyle\int e^{3x}\sin3x\,dx$.
X: $\displaystyle\int e^{3x}\sin3x\,dx=-\frac{e^{3x}\cos3x}3+I_2$.
X: $I_2=\dfrac{e^{3x}\sin3x}3+\dfrac{e^{3x}\cos3x}3-I_2\Rightarrow2I_2=\dfrac{e^{3x}(\sin3x+\cos3x)}{3}$.
S: Combine: $I_1-3I_2$.
X: $3I_2=3\cdot\dfrac{e^{3x}(\cos3x+\sin3x)}6=\dfrac{e^{3x}(\cos3x+\sin3x)}2$.
X: $I_1-3I_2=\dfrac{e^{3x}(3\sin x-\cos x)}{10}-\dfrac{e^{3x}(\cos3x+\sin3x)}2$.
A: $\frac{e^{3x}(3\sin x-\cos x)}{10}-\frac{e^{3x}(\cos3x+\sin3x)}{2}+c$.

#Q 3.4 1
Q: Evaluate $\displaystyle\int\frac{5x+7}{(x+1)(x+2)}\,dx$.
T: u3-partial-fractions
S: $\dfrac{5x+7}{(x+1)(x+2)}=\dfrac A{x+1}+\dfrac B{x+2}\Rightarrow5x+7=A(x+2)+B(x+1)$.
C: u3-partial-fractions
X: Two different linear factors: one constant over each.
X: Multiply both sides by $(x+1)(x+2)$: $5x+7=A(x+2)+B(x+1)$.
S: $x=-1$: $2=A$. $\ x=-2$: $-3=-B\Rightarrow B=3$.
X: $x=-1$ kills the $B$ term: $5(-1)+7=A(-1+2)\Rightarrow2=A$.
X: $x=-2$ kills the $A$ term: $5(-2)+7=B(-2+1)\Rightarrow-3=-B\Rightarrow B=3$.
S: $\int\left(\dfrac2{x+1}+\dfrac3{x+2}\right)dx=2\ln|x+1|+3\ln|x+2|+c$.
X: $\displaystyle\int\frac{dx}{x+k}=\ln|x+k|$.
X: $2\ln|x+1|+3\ln|x+2|$.
A: $2\ln|x+1|+3\ln|x+2|+c$.

#Q 3.4 2
Q: Evaluate $\displaystyle\int\frac{3x+5}{x^2+4x+3}\,dx$.
T: u3-partial-fractions, f-factor
S: Factor: $x^2+4x+3=(x+1)(x+3)$.
C: f-factor
X: Two numbers with product 3 and sum 4: $1$ and $3$.
S: $3x+5=A(x+3)+B(x+1)$: $x=-1\Rightarrow A=1$; $x=-3\Rightarrow-4=-2B\Rightarrow B=2$.
C: u3-partial-fractions
X: $\dfrac{3x+5}{(x+1)(x+3)}=\dfrac A{x+1}+\dfrac B{x+3}$, so $3x+5=A(x+3)+B(x+1)$.
X: $x=-1$: $2=2A\Rightarrow A=1$.
X: $x=-3$: $-4=-2B\Rightarrow B=2$.
X: $\displaystyle\int\left(\frac1{x+1}+\frac2{x+3}\right)dx=\ln|x+1|+2\ln|x+3|$.
A: $\ln|x+1|+2\ln|x+3|+c$.

#Q 3.4 3
Q: Evaluate $\displaystyle\int\frac{x^3+2x^2-x-1}{x^2-1}\,dx$.
T: u3-improper-fraction, u3-partial-fractions
S: Improper: divide. $x^3+2x^2-x-1=(x^2-1)(x+2)+1$, so the integrand is $x+2+\dfrac1{x^2-1}$.
C: u3-improper-fraction
X: Top degree 3, bottom degree 2: divide first.
X: $x^3\div x^2=x$; $\ x(x^2-1)=x^3-x$; subtract: $2x^2-1$.
X: $2x^2\div x^2=2$; $\ 2(x^2-1)=2x^2-2$; subtract: remainder $1$.
X: Quotient $x+2$, remainder $1$.
S: $\dfrac1{x^2-1}=\dfrac12\left(\dfrac1{x-1}-\dfrac1{x+1}\right)$.
C: u3-partial-fractions
X: $\dfrac1{(x-1)(x+1)}=\dfrac A{x-1}+\dfrac B{x+1}$, $1=A(x+1)+B(x-1)$.
X: $x=1$: $A=\tfrac12$. $x=-1$: $B=-\tfrac12$.
S: Integrate: $\dfrac{x^2}2+2x+\dfrac12\ln\left|\dfrac{x-1}{x+1}\right|+c$.
X: $\displaystyle\int(x+2)\,dx=\frac{x^2}2+2x$.
X: $\tfrac12\ln|x-1|-\tfrac12\ln|x+1|=\tfrac12\ln\left|\dfrac{x-1}{x+1}\right|$.
A: $\frac{x^2}{2}+2x+\frac12\ln\left|\frac{x-1}{x+1}\right|+c$.

#Q 3.4 7
Q: Evaluate $\displaystyle\int\frac{x^2-3}{(x+2)^3}\,dx$.
T: u3-partial-fractions, u3-substitution
S: Let $u=x+2$: $x^2-3=(u-2)^2-3=u^2-4u+1$.
W: With a single repeated factor, substituting $u=x+2$ gives the partial fractions immediately.
C: u3-substitution
X: $u=x+2\Rightarrow x=u-2$, $dx=du$.
X: $(u-2)^2=u^2-4u+4$, so $x^2-3=u^2-4u+1$.
S: $\displaystyle\int\frac{u^2-4u+1}{u^3}du=\int\left(\frac1u-\frac4{u^2}+\frac1{u^3}\right)du=\ln|u|+\frac4u-\frac1{2u^2}+c$.
C: u3-partial-fractions
X: Divide each term by $u^3$: $\dfrac{u^2}{u^3}=\dfrac1u$, $\dfrac{4u}{u^3}=\dfrac4{u^2}$, $\dfrac{1}{u^3}$.
X: $\displaystyle\int\frac{du}u=\ln|u|$.
X: $\displaystyle\int4u^{-2}du=4\cdot\frac{u^{-1}}{-1}=-\frac4u$; subtracted, it becomes $+\dfrac4u$.
X: $\displaystyle\int u^{-3}du=\frac{u^{-2}}{-2}=-\frac{1}{2u^2}$.
A: $\ln|x+2|+\frac{4}{x+2}-\frac{1}{2(x+2)^2}+c$.

#Q 3.4 8
Q: Evaluate $\displaystyle\int\frac{e^x-1}{e^x(e^x+1)}\,dx$.
T: u3-partial-fractions, u3-substitution
S: $u=e^x$, $dx=\dfrac{du}u$: $\displaystyle\int\frac{u-1}{u^2(u+1)}du$.
C: u3-substitution
X: $u=e^x\Rightarrow du=e^x\,dx=u\,dx\Rightarrow dx=\dfrac{du}u$.
X: $\dfrac{u-1}{u(u+1)}\cdot\dfrac{du}{u}=\dfrac{u-1}{u^2(u+1)}\,du$.
S: $\dfrac{u-1}{u^2(u+1)}=\dfrac Au+\dfrac B{u^2}+\dfrac C{u+1}$: $u=0\Rightarrow B=-1$; $u=-1\Rightarrow C=-2$; $u^2$-coefficients $0=A+C\Rightarrow A=2$.
C: u3-partial-fractions
!:
X: $u-1=Au(u+1)+B(u+1)+Cu^2$.
X: $u=0$: $-1=B$.
X: $u=-1$: $-2=C(1)\Rightarrow C=-2$.
X: Coefficient of $u^2$: left $0$, right $A+C$, so $A=2$.
S: $\int\left(\dfrac2u-\dfrac1{u^2}-\dfrac2{u+1}\right)du=2\ln u+\dfrac1u-2\ln(u+1)+c$.
X: $\displaystyle\int\frac2u\,du=2\ln u$ ($u>0$).
X: $-\displaystyle\int u^{-2}du=-\frac{u^{-1}}{-1}=\frac1u$.
X: $-2\displaystyle\int\frac{du}{u+1}=-2\ln(u+1)$.
S: Back to $x$ ($\ln e^x=x$): $\ 2x+e^{-x}-2\ln(e^x+1)+c$.
X: $2\ln e^x=2x$; $\ \dfrac1{e^x}=e^{-x}$.
A: $2x+e^{-x}-2\ln(e^x+1)+c$.

#Q 3.4 10
Q: Evaluate $\displaystyle\int\frac{x^3+4x^2+5x+2}{(x+1)^3(x+2)}\,dx$.
T: u3-improper-fraction, f-factor
S: Factor the numerator: $x^3+4x^2+5x+2=(x+1)^2(x+2)$.
W: $x=-1$ makes the numerator $-1+4-5+2=0$, so $(x+1)$ is a factor; dividing twice gives $(x+1)^2(x+2)$.
C: f-factor
!:
X: Put $x=-1$ into the numerator: $-1+4-5+2=0$, so $(x+1)$ is a factor.
X: Divide: $x^3+4x^2+5x+2=(x+1)(x^2+3x+2)$.
X: $x^2+3x+2=(x+1)(x+2)$, so the numerator is $(x+1)^2(x+2)$.
S: The fraction cancels to $\dfrac{1}{x+1}$.
X: $\dfrac{(x+1)^2(x+2)}{(x+1)^3(x+2)}$: cancel $(x+1)^2$ and $(x+2)$.
X: Left: $\dfrac1{x+1}$, whose integral is $\ln|x+1|$.
A: $\ln|x+1|+c$.

#Q 3.4 11
Q: Evaluate $\displaystyle\int\frac{x^2+2x-1}{(x-1)(x^2+1)}\,dx$.
T: u3-partial-fractions
S: $\dfrac{x^2+2x-1}{(x-1)(x^2+1)}=\dfrac A{x-1}+\dfrac{Bx+C}{x^2+1}$.
C: u3-partial-fractions
X: $x^2+1$ cannot be factorised, so its numerator is a linear $Bx+C$.
S: $x^2+2x-1=A(x^2+1)+(Bx+C)(x-1)$. $x=1$: $2=2A\Rightarrow A=1$. $x^2$: $1=A+B\Rightarrow B=0$. Constant: $-1=A-C\Rightarrow C=2$.
X: $x=1$: $1+2-1=A(2)\Rightarrow A=1$.
X: Coefficient of $x^2$: $1=A+B\Rightarrow B=0$.
X: Constant term: $-1=A\cdot1+C\cdot(-1)=1-C\Rightarrow C=2$.
X: Check the $x$ term: $2=-B+C=0+2$ ✓.
S: $\int\left(\dfrac1{x-1}+\dfrac2{x^2+1}\right)dx=\ln|x-1|+2\tan^{-1}x+c$.
X: $\displaystyle\int\frac{dx}{x-1}=\ln|x-1|$ and $\displaystyle\int\frac{2\,dx}{x^2+1}=2\tan^{-1}x$.
A: $\ln|x-1|+2\tan^{-1}x+c$.

#Q 3.5 1(i)
Q: Evaluate $\displaystyle\int_1^2(x^2+x)\,dx$.
T: u3-definite
S: $\left[\dfrac{x^3}3+\dfrac{x^2}2\right]_1^2=\left(\dfrac83+2\right)-\left(\dfrac13+\dfrac12\right)$.
C: u3-definite
X: $\displaystyle\int x^2dx=\frac{x^3}3$, $\displaystyle\int x\,dx=\frac{x^2}2$.
X: At $x=2$: $\dfrac83+\dfrac42=\dfrac83+2$.
X: At $x=1$: $\dfrac13+\dfrac12$.
S: $=\dfrac73+\dfrac32=\dfrac{23}6$.
X: $\dfrac83-\dfrac13=\dfrac73$ and $2-\dfrac12=\dfrac32$.
X: $\dfrac73+\dfrac32=\dfrac{14}6+\dfrac96=\dfrac{23}6$.
A: $\frac{23}{6}$.

#Q 3.5 1(ii)
Q: Evaluate $\displaystyle\int_{-2}^3(4x^3+3x^2+2x)\,dx$.
T: u3-definite
S: Antiderivative: $x^4+x^3+x^2$.
X: $\displaystyle\int4x^3dx=x^4$, $\displaystyle\int3x^2dx=x^3$, $\displaystyle\int2x\,dx=x^2$.
S: $\left[x^4+x^3+x^2\right]_{-2}^3=(81+27+9)-(16-8+4)=117-12=105$.
W: Careful with signs at $x=-2$: $(-2)^4=16$, $(-2)^3=-8$, $(-2)^2=4$.
X: At $3$: $81+27+9=117$.
X: At $-2$: $16+(-8)+4=12$.
X: $117-12=105$.
A: $105$.

#Q 3.5 1(iii)
Q: Evaluate $\displaystyle\int_0^{\pi/2}\sin^2x\,dx$.
T: u3-definite, u3-trig-integrals
S: $\sin^2x=\dfrac{1-\cos2x}2$: antiderivative $\dfrac x2-\dfrac{\sin2x}4$.
C: f-compound
X: $\cos2x=1-2\sin^2x\Rightarrow\sin^2x=\dfrac{1-\cos2x}2$.
X: $\displaystyle\int\frac12\,dx=\frac x2$ and $\displaystyle\int\frac{\cos2x}2dx=\frac{\sin2x}4$.
S: $\left[\dfrac x2-\dfrac{\sin2x}4\right]_0^{\pi/2}=\dfrac\pi4-0=\dfrac\pi4$.
X: At $\tfrac\pi2$: $\dfrac{\pi}{4}-\dfrac{\sin\pi}{4}=\dfrac\pi4-0$.
X: At $0$: $0-\dfrac{\sin0}4=0$.
A: $\frac{\pi}{4}$.

#Q 3.5 1(iv)
Q: Evaluate $\displaystyle\int_0^{\pi/4}\frac{dx}{1+\sin x}$.
T: u3-definite, u3-trig-integrals
S: Multiply by $\dfrac{1-\sin x}{1-\sin x}$: $\dfrac{1-\sin x}{\cos^2x}=\sec^2x-\sec x\tan x$.
C: f-trig-identities
!:
X: Bottom: $(1+\sin x)(1-\sin x)=1-\sin^2x=\cos^2x$.
X: $\dfrac{1-\sin x}{\cos^2x}=\dfrac1{\cos^2x}-\dfrac{\sin x}{\cos x}\cdot\dfrac1{\cos x}=\sec^2x-\tan x\sec x$.
S: $\left[\tan x-\sec x\right]_0^{\pi/4}=(1-\sqrt2)-(0-1)=2-\sqrt2$.
X: $\displaystyle\int\sec^2x\,dx=\tan x$ and $\displaystyle\int\sec x\tan x\,dx=\sec x$.
X: At $\tfrac\pi4$: $\tan\tfrac\pi4=1$, $\sec\tfrac\pi4=\sqrt2$: $1-\sqrt2$.
X: At $0$: $\tan0=0$, $\sec0=1$: $0-1=-1$.
X: $(1-\sqrt2)-(-1)=2-\sqrt2$.
A: $2-\sqrt2$.

#Q 3.5 1(v)
Q: Evaluate $\displaystyle\int_0^{\pi/2}\cos^3\theta\,d\theta$.
T: u3-definite, u3-substitution
S: $\cos^3\theta=(1-\sin^2\theta)\cos\theta$; with $u=\sin\theta$ the antiderivative is $\sin\theta-\dfrac{\sin^3\theta}3$.
C: u3-substitution
X: $\cos^3\theta=\cos^2\theta\cdot\cos\theta=(1-\sin^2\theta)\cos\theta$.
X: $u=\sin\theta$, $du=\cos\theta\,d\theta$: $\displaystyle\int(1-u^2)\,du=u-\frac{u^3}3$.
S: $\left[\sin\theta-\dfrac{\sin^3\theta}3\right]_0^{\pi/2}=1-\dfrac13=\dfrac23$.
X: At $\tfrac\pi2$: $\sin\tfrac\pi2=1$, giving $1-\tfrac13$.
X: At $0$: $\sin0=0$, giving $0$.
A: $\frac{2}{3}$.

#Q 3.5 1(viii)
Q: Evaluate $\displaystyle\int_0^1\tan^{-1}x\,dx$.
T: u3-definite, u3-by-parts
S: By parts: $\int\tan^{-1}x\,dx=x\tan^{-1}x-\displaystyle\int\frac{x}{1+x^2}dx=x\tan^{-1}x-\tfrac12\ln(1+x^2)$.
C: u3-by-parts
X: $u=\tan^{-1}x$, $du=\dfrac{dx}{1+x^2}$; $\ v=x$.
X: $\displaystyle\int\frac{x}{1+x^2}dx=\frac12\int\frac{2x}{1+x^2}dx=\frac12\ln(1+x^2)$.
S: $\left[x\tan^{-1}x-\tfrac12\ln(1+x^2)\right]_0^1=\dfrac\pi4-\tfrac12\ln2$.
X: At $1$: $1\cdot\tan^{-1}1-\tfrac12\ln2=\dfrac\pi4-\tfrac12\ln2$.
X: At $0$: $0-\tfrac12\ln1=0$.
A: $\frac{\pi}{4}-\frac12\ln2$.

#Q 3.5 2(i)
Q: Evaluate $\displaystyle\int_{-1}^1f(x)\,dx$, where $f(x)=5-3x$ for $x\le0$ and $f(x)=5+3x$ for $x>0$.
T: u3-abs-integral, u3-def-properties
S: Split at $0$: $\displaystyle\int_{-1}^0(5-3x)\,dx+\int_0^1(5+3x)\,dx$.
C: u3-def-properties
X: The rule for $f$ changes at $x=0$, so split the interval there.
S: $\left[5x-\tfrac32x^2\right]_{-1}^0=0-\left(-5-\tfrac32\right)=\tfrac{13}2$, and $\left[5x+\tfrac32x^2\right]_0^1=\tfrac{13}2$.
X: Left piece at $0$: $0$. At $-1$: $5(-1)-\tfrac32(1)=-\tfrac{13}2$. Difference: $\tfrac{13}2$.
X: Right piece at $1$: $5+\tfrac32=\tfrac{13}2$. At $0$: $0$.
X: Total: $\tfrac{13}2+\tfrac{13}2=13$.
A: $13$.

#Q 3.5 2(ii)
Q: Evaluate $\displaystyle\int_{-3}^5f(x)\,dx$, where $f(x)=|x-4|+|x|$.
T: u3-abs-integral
S: $\int_{-3}^5|x-4|\,dx=\int_{-3}^4(4-x)\,dx+\int_4^5(x-4)\,dx=\tfrac{49}2+\tfrac12=25$.
W: The area under $|x-4|$ is two triangles: base 7 height 7, and base 1 height 1.
C: u3-abs-integral
X: $|x-4|=4-x$ for $x\le4$ and $x-4$ for $x\ge4$.
X: $\displaystyle\int_{-3}^4(4-x)\,dx=\left[4x-\tfrac{x^2}2\right]_{-3}^4=(16-8)-(-12-\tfrac92)=8+\tfrac{33}2=\tfrac{49}2$.
X: $\displaystyle\int_4^5(x-4)\,dx=\left[\tfrac{x^2}2-4x\right]_4^5=\left(\tfrac{25}2-20\right)-(8-16)=\tfrac12$.
S: $\int_{-3}^5|x|\,dx=\int_{-3}^0(-x)\,dx+\int_0^5x\,dx=\tfrac92+\tfrac{25}2=17$.
X: $\displaystyle\int_{-3}^0(-x)\,dx=\left[-\tfrac{x^2}2\right]_{-3}^0=0+\tfrac92=\tfrac92$.
X: $\displaystyle\int_0^5x\,dx=\tfrac{25}2$.
X: $\tfrac92+\tfrac{25}2=\tfrac{34}2=17$.
A: $25+17=42$.

#Q 3.5 2(iii)
Q: Evaluate $\displaystyle\int_{-3}^4|4-x^2|\,dx$.
T: u3-abs-integral
S: $4-x^2\ge0$ for $-2\le x\le2$. Split: $\displaystyle\int_{-3}^{-2}(x^2-4)\,dx+\int_{-2}^2(4-x^2)\,dx+\int_2^4(x^2-4)\,dx$.
C: u3-abs-integral
X: $4-x^2=(2-x)(2+x)\ge0$ exactly when $-2\le x\le2$.
X: Outside that, $|4-x^2|=x^2-4$.
S: $\left[\tfrac{x^3}3-4x\right]_{-3}^{-2}=\tfrac73$, $\ \left[4x-\tfrac{x^3}3\right]_{-2}^2=\tfrac{32}3$, $\ \left[\tfrac{x^3}3-4x\right]_2^4=\tfrac{32}3$.
X: $\left[\tfrac{x^3}3-4x\right]$ at $-2$: $-\tfrac83+8=\tfrac{16}3$; at $-3$: $-9+12=3$. Difference $\tfrac{16}3-3=\tfrac73$.
X: $\left[4x-\tfrac{x^3}3\right]$ at $2$: $8-\tfrac83=\tfrac{16}3$; at $-2$: $-\tfrac{16}3$. Difference $\tfrac{32}3$.
X: $\left[\tfrac{x^3}3-4x\right]$ at $4$: $\tfrac{64}3-16=\tfrac{16}3$; at $2$: $\tfrac83-8=-\tfrac{16}3$. Difference $\tfrac{32}3$.
A: $\frac73+\frac{32}3+\frac{32}3=\frac{71}{3}$.

#Q 3.5 4(i)
Q: Simplify $\displaystyle\int_0^1f(x)\,dx-\int_0^2f(x)\,dx-\int_3^1f(x)\,dx+\int_3^2f(x)\,dx$.
T: u3-def-properties
S: Write each integral with an antiderivative $F$: $[F(1)-F(0)]-[F(2)-F(0)]-[F(1)-F(3)]+[F(2)-F(3)]$.
C: u3-def-properties
!:
X: $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$ for every pair of limits.
X: $\int_3^1f=F(1)-F(3)$ and $\int_3^2f=F(2)-F(3)$.
S: Every term cancels.
X: $F(1)$: $+1-1=0$. $\ F(0)$: $-1+1=0$. $\ F(2)$: $-1+1=0$. $\ F(3)$: $+1-1=0$.
A: $0$.

#Q 3.5 4(ii)
Q: Simplify $\displaystyle\int_0^35f(x)\,dx-\int_1^35f(4-x)\,dx-\int_1^55f(x)\,dx-\int_0^54f(5-x)\,dx$.
T: u3-def-properties, u3-definite-sub
S: Substitute $u=4-x$: $\int_1^3f(4-x)\,dx=\int_3^1f(u)(-du)=\int_1^3f(u)\,du$. Similarly $\int_0^5f(5-x)\,dx=\int_0^5f(u)\,du$.
C: u3-definite-sub
!:
X: $u=4-x\Rightarrow du=-dx$; $x=1\to u=3$, $x=3\to u=1$.
X: $\displaystyle\int_3^1f(u)(-du)=\int_1^3f(u)\,du$ (swapping the limits removes the minus).
X: $u=5-x$ on $[0,5]$: $x=0\to u=5$, $x=5\to u=0$, giving $\displaystyle\int_0^5f(u)\,du$.
S: The expression is $5\int_0^3f-5\int_1^3f-5\int_1^5f-4\int_0^5f=5\int_0^1f-5\int_1^5f-4\int_0^5f$.
C: u3-def-properties
X: $\int_0^3f-\int_1^3f=\int_0^1f$ (remove the common part).
X: So $5\int_0^3f-5\int_1^3f=5\int_0^1f$.
S: Split $\int_0^5f=\int_0^1f+\int_1^5f$: $\ 5\int_0^1f-5\int_1^5f-4\int_0^1f-4\int_1^5f=\int_0^1f-9\int_1^5f$.
X: $-4\int_0^5f=-4\int_0^1f-4\int_1^5f$.
X: $5\int_0^1f-4\int_0^1f=\int_0^1f$ and $-5\int_1^5f-4\int_1^5f=-9\int_1^5f$.
S: Check with $f(x)=1$: the original is $15-10-20-20=-35$ and $1-9(4)=-35$ ✓.
X: With $f=1$: $\int_a^b1\,dx=b-a$. Original: $5(3)-5(2)-5(4)-4(5)=15-10-20-20=-35$.
X: Answer: $(1)-9(4)=1-36=-35$ ✓.
A: $\displaystyle\int_0^1f(x)\,dx-9\int_1^5f(x)\,dx$.

#Q 3.5 5
Q: Prove that $\displaystyle\int_0^1x^m(1-x)^n\,dx=\int_0^1x^n(1-x)^m\,dx$ and hence evaluate $\displaystyle\int_0^1x(1-x)^{10}\,dx$.
T: u3-king-property
S: Use $\int_0^af(x)\,dx=\int_0^af(a-x)\,dx$ with $a=1$: replacing $x$ by $1-x$ turns $x^m(1-x)^n$ into $(1-x)^mx^n$. $\blacksquare$
C: u3-king-property
X: Substitute $x=1-u$: $dx=-du$, and $x=0\to u=1$, $x=1\to u=0$.
X: $\displaystyle\int_1^0(1-u)^mu^n(-du)=\int_0^1u^n(1-u)^m\,du$.
X: The letter used for the variable does not matter, so this is $\displaystyle\int_0^1x^n(1-x)^m\,dx$.
S: Hence $\displaystyle\int_0^1x(1-x)^{10}dx=\int_0^1x^{10}(1-x)\,dx=\int_0^1(x^{10}-x^{11})\,dx$.
X: Here $m=1$, $n=10$, so swap them: $x^{10}(1-x)^1$.
X: Multiply out: $x^{10}-x^{11}$.
S: $=\dfrac1{11}-\dfrac1{12}=\dfrac1{132}$.
X: $\displaystyle\int_0^1x^{10}dx=\frac1{11}$ and $\displaystyle\int_0^1x^{11}dx=\frac1{12}$.
X: $\dfrac1{11}-\dfrac1{12}=\dfrac{12-11}{132}=\dfrac1{132}$.
A: $\frac{1}{132}$.

#Q 3.5 6(i)
Q: Evaluate $\displaystyle\int_0^4x\sqrt{4-x}\,dx$.
T: u3-definite-sub
S: $u=4-x$: $x=4-u$, $dx=-du$, $x=0\to u=4$, $x=4\to u=0$.
C: u3-definite-sub
X: $u=4-x\Rightarrow x=4-u$ and $du=-dx$.
X: New limits: $x=0$ gives $u=4$; $x=4$ gives $u=0$.
S: $\displaystyle\int_4^0(4-u)\sqrt u\,(-du)=\int_0^4\left(4u^{1/2}-u^{3/2}\right)du=\left[\tfrac83u^{3/2}-\tfrac25u^{5/2}\right]_0^4$.
X: $\int_4^0(\dots)(-du)=\int_0^4(\dots)\,du$.
X: $(4-u)u^{1/2}=4u^{1/2}-u^{3/2}$.
X: $\displaystyle\int4u^{1/2}du=4\cdot\frac{u^{3/2}}{3/2}=\frac83u^{3/2}$ and $\displaystyle\int u^{3/2}du=\frac25u^{5/2}$.
S: $=\tfrac83(8)-\tfrac25(32)=\tfrac{64}3-\tfrac{64}5=\tfrac{128}{15}$.
X: $4^{3/2}=(\sqrt4)^3=8$ and $4^{5/2}=2^5=32$.
X: $\dfrac83(8)=\dfrac{64}3$ and $\dfrac25(32)=\dfrac{64}5$.
X: $\dfrac{64}3-\dfrac{64}5=\dfrac{320-192}{15}=\dfrac{128}{15}$.
A: $\frac{128}{15}$.

#Q 3.5 6(ii)
Q: Evaluate $\displaystyle\int_0^1\frac{x^2}{\sqrt{1-x}}\,dx$.
T: u3-definite-sub
S: $u=1-x$: $\displaystyle\int_0^1\frac{(1-u)^2}{\sqrt u}du=\int_0^1\left(u^{-1/2}-2u^{1/2}+u^{3/2}\right)du$.
C: u3-definite-sub
X: $u=1-x$: $x=1-u$, $dx=-du$, limits $0\to1$ become $1\to0$; swapping them cancels the minus.
X: $(1-u)^2=1-2u+u^2$; divide each term by $u^{1/2}$: $u^{-1/2}-2u^{1/2}+u^{3/2}$.
S: $\left[2u^{1/2}-\tfrac43u^{3/2}+\tfrac25u^{5/2}\right]_0^1=2-\tfrac43+\tfrac25=\tfrac{16}{15}$.
X: $\displaystyle\int u^{-1/2}=2u^{1/2}$, $\displaystyle\int2u^{1/2}=\frac43u^{3/2}$, $\displaystyle\int u^{3/2}=\frac25u^{5/2}$.
X: At $u=1$: $2-\tfrac43+\tfrac25=\tfrac{30-20+6}{15}=\tfrac{16}{15}$. At $u=0$: $0$.
A: $\frac{16}{15}$.

#Q 3.5 8
Q: Let $\displaystyle\int_0^3f(x)\,dx=20$ and $\displaystyle\int_0^{10}f(x)\,dx=45$. Evaluate $\displaystyle\int_3^{10}f(x)\,dx$.
T: u3-def-properties
S: $\int_0^{10}f=\int_0^3f+\int_3^{10}f\Rightarrow45=20+\int_3^{10}f$.
C: u3-def-properties
X: The interval $[0,10]$ is $[0,3]$ followed by $[3,10]$, so the integrals add.
X: $45=20+\displaystyle\int_3^{10}f\Rightarrow\int_3^{10}f=45-20=25$.
A: $\int_3^{10}f(x)\,dx=25$.

#Q 3.5 9
Q: Given $\displaystyle\int_0^9f(x)\,dx=16$ and $\displaystyle\int_0^3f(x)\,dx=12$, evaluate $\displaystyle\int_3^9\big(2f(x)+5\big)\,dx$.
T: u3-def-properties
S: $\int_3^9f=16-12=4$.
C: u3-def-properties
X: $\displaystyle\int_0^9f=\int_0^3f+\int_3^9f\Rightarrow16=12+\int_3^9f$.
X: $\displaystyle\int_3^9f=4$.
S: $\int_3^9(2f+5)\,dx=2(4)+5(9-3)=8+30$.
X: $\displaystyle\int_3^9(2f+5)\,dx=2\int_3^9f\,dx+\int_3^95\,dx$.
X: $\displaystyle\int_3^95\,dx=5\times(9-3)=30$ (a rectangle of width 6 and height 5).
X: $2(4)+30=38$.
A: $38$.

#Q 3.5 11
Q: Show that $\displaystyle\int_{-1}^1(1-x)f(1-x^2)\,dx=\int_{-1}^1f(1-x^2)\,dx$.
T: u3-even-odd, u3-def-properties
S: Split: $\displaystyle\int_{-1}^1(1-x)f(1-x^2)\,dx=\int_{-1}^1f(1-x^2)\,dx-\int_{-1}^1xf(1-x^2)\,dx$.
C: u3-def-properties
X: $(1-x)f(1-x^2)=f(1-x^2)-xf(1-x^2)$.
S: $g(x)=xf(1-x^2)$ is odd: $g(-x)=-xf(1-x^2)=-g(x)$. So $\int_{-1}^1g=0$. $\blacksquare$
C: u3-even-odd
X: $g(-x)=(-x)f(1-(-x)^2)=-xf(1-x^2)=-g(x)$, because $(-x)^2=x^2$.
X: An odd function's area to the left of $0$ cancels its area to the right, so $\displaystyle\int_{-1}^1g=0$.
A: The odd part integrates to $0$, leaving $\int_{-1}^1f(1-x^2)\,dx$.

#Q 3.5 13
Q: Show that $\displaystyle\int_{-a}^a\frac{f(x)}{1+e^x}\,dx=\int_0^af(x)\,dx$ where $f$ is even. Hence evaluate $\displaystyle\int_{-a}^a\frac{x^2}{1+e^x}\,dx$.
T: u3-king-property, u3-even-odd
S: Let $I=\displaystyle\int_{-a}^a\frac{f(x)}{1+e^x}dx$. Replace $x$ by $-x$ (here $a+b=0$): $I=\displaystyle\int_{-a}^a\frac{f(-x)}{1+e^{-x}}dx=\int_{-a}^a\frac{e^xf(x)}{e^x+1}dx$.
W: $f$ is even, so $f(-x)=f(x)$; multiplying top and bottom by $e^x$ tidies $\frac{1}{1+e^{-x}}$.
C: u3-king-property
!:
X: $\displaystyle\int_a^bf(x)\,dx=\int_a^bf(a+b-x)\,dx$; here $a+b=-a+a=0$, so replace $x$ by $-x$.
X: $f(-x)=f(x)$ because $f$ is even.
X: $\dfrac{1}{1+e^{-x}}=\dfrac{e^x}{e^x\cdot1+e^x\cdot e^{-x}}=\dfrac{e^x}{e^x+1}$.
S: Add the two forms: $2I=\displaystyle\int_{-a}^a\frac{(1+e^x)f(x)}{1+e^x}dx=\int_{-a}^af(x)\,dx=2\int_0^af(x)\,dx$. So $I=\int_0^af$. $\blacksquare$
C: u3-even-odd
X: $\dfrac{f(x)}{1+e^x}+\dfrac{e^xf(x)}{1+e^x}=\dfrac{(1+e^x)f(x)}{1+e^x}=f(x)$.
X: For an even $f$, $\displaystyle\int_{-a}^af=2\int_0^af$.
X: $2I=2\displaystyle\int_0^af\Rightarrow I=\int_0^af$.
S: With $f(x)=x^2$ (even): $\displaystyle\int_{-a}^a\frac{x^2}{1+e^x}dx=\int_0^ax^2\,dx=\frac{a^3}3$.
X: $\displaystyle\int_0^ax^2\,dx=\left[\frac{x^3}3\right]_0^a=\frac{a^3}3$.
A: $\frac{a^3}{3}$.

#Q 3.5 15(ii)
Q: Show that $\displaystyle\int_0^\pi\frac{\sin x\cos x}{1+e^{\sin x}}\,dx=0$.
T: u3-king-property
S: Replace $x$ by $\pi-x$: $\sin(\pi-x)=\sin x$ and $\cos(\pi-x)=-\cos x$.
C: f-quadrants
X: $\displaystyle\int_0^\pi f(x)\,dx=\int_0^\pi f(\pi-x)\,dx$ (replace $x$ by $0+\pi-x$).
X: $\sin(\pi-x)=\sin x$ (sine is positive in quadrant II, same value).
X: $\cos(\pi-x)=-\cos x$.
S: So $I=\displaystyle\int_0^\pi\frac{\sin x(-\cos x)}{1+e^{\sin x}}dx=-I$.
C: u3-king-property
X: The new integrand is $\dfrac{\sin x\cdot(-\cos x)}{1+e^{\sin x}}=-\dfrac{\sin x\cos x}{1+e^{\sin x}}$.
X: Its integral is $-I$, and it equals $I$.
S: $2I=0\Rightarrow I=0$. $\blacksquare$
X: $I=-I\Rightarrow I+I=0\Rightarrow I=0$.
A: $I=-I$, so $I=0$.

#Q 3.5 15(iii)
Q: Show that $\displaystyle\int_0^\pi x(\pi-x)\cos(\pi-x)\,dx=0$.
T: u3-king-property
S: Replacing $x$ by $\pi-x$ leaves $x(\pi-x)$ unchanged and turns $\cos(\pi-x)$ into $\cos x$: $\ I=\displaystyle\int_0^\pi x(\pi-x)\cos x\,dx$.
C: u3-king-property
X: Replace $x$ by $\pi-x$: $x\to\pi-x$ and $\pi-x\to\pi-(\pi-x)=x$.
X: So $x(\pi-x)$ becomes $(\pi-x)x$, the same.
X: $\cos(\pi-x)$ becomes $\cos(\pi-(\pi-x))=\cos x$.
S: But $\cos(\pi-x)=-\cos x$, so the original is $I=-\displaystyle\int_0^\pi x(\pi-x)\cos x\,dx$.
C: f-quadrants
X: Directly from the identity: $\cos(\pi-x)=-\cos x$.
X: So the original integral is $-\displaystyle\int_0^\pi x(\pi-x)\cos x\,dx$.
S: Both are true, so $I=-I\Rightarrow I=0$. $\blacksquare$
X: Step 1 says $I=J$ and step 2 says $I=-J$, where $J=\displaystyle\int_0^\pi x(\pi-x)\cos x\,dx$.
X: So $I=-I$, giving $I=0$.
A: $I=0$.

#Q 3.5 16(i)
Q: Evaluate $\displaystyle\int_1^3\frac{x^2}{x^2+(4-x)^2}\,dx$.
T: u3-king-property
S: Here $a+b=4$. Replacing $x$ by $4-x$: $I=\displaystyle\int_1^3\frac{(4-x)^2}{(4-x)^2+x^2}dx$.
C: u3-king-property
X: Replace $x$ by $1+3-x=4-x$.
X: $x^2\to(4-x)^2$ and $(4-x)^2\to(4-(4-x))^2=x^2$.
X: The bottom is the same sum in the other order.
S: Add: $2I=\displaystyle\int_1^3\frac{x^2+(4-x)^2}{x^2+(4-x)^2}dx=\int_1^31\,dx=2$.
X: $I+I=\displaystyle\int_1^3\frac{x^2+(4-x)^2}{x^2+(4-x)^2}dx$.
X: The integrand is 1, so $2I=3-1=2$ and $I=1$.
A: $I=1$.

#Q 3.5 16(ii)
Q: Evaluate $\displaystyle\int_0^{\ln2}\frac{e^x}{e^x+2e^{-x}}\,dx$.
T: u3-definite-sub, u3-integral-rules
S: Multiply top and bottom by $e^x$: $\dfrac{e^{2x}}{e^{2x}+2}$.
X: Top: $e^x\cdot e^x=e^{2x}$. Bottom: $e^x\cdot e^x+2e^{-x}\cdot e^x=e^{2x}+2$.
S: The numerator is half the derivative of the denominator: antiderivative $\tfrac12\ln(e^{2x}+2)$.
C: u3-integral-rules
X: $\dfrac{d}{dx}(e^{2x}+2)=2e^{2x}$, so $e^{2x}=\tfrac12\cdot$(derivative of the bottom).
X: $\displaystyle\int\frac{f'}{f}=\ln|f|$, so the antiderivative is $\tfrac12\ln(e^{2x}+2)$.
S: $\tfrac12\left[\ln(e^{2x}+2)\right]_0^{\ln2}=\tfrac12\left[\ln(4+2)-\ln(1+2)\right]=\tfrac12\ln2$.
W: $e^{2\ln2}=e^{\ln4}=4$.
X: Upper limit: $e^{2\ln2}=e^{\ln4}=4$, so $\ln(4+2)=\ln6$.
X: Lower limit: $e^0=1$, so $\ln(1+2)=\ln3$.
X: $\tfrac12(\ln6-\ln3)=\tfrac12\ln\dfrac63=\tfrac12\ln2$.
A: $\frac12\ln2$.

#Q 3.5 17(i)
Q: Find $\dfrac{d}{dt}\displaystyle\int_\pi^t\frac{\sin y}{1+\sqrt y}\,dy$.
T: u3-ftc1
S: By the fundamental theorem, differentiating the integral with respect to its upper limit gives the integrand at that limit.
C: u3-ftc1
X: If $F'=f$, the integral is $F(t)-F(\pi)$.
X: $\dfrac{d}{dt}\left[F(t)-F(\pi)\right]=f(t)-0=f(t)$, since $F(\pi)$ is a constant.
X: $f(t)=\dfrac{\sin t}{1+\sqrt t}$.
A: $\frac{\sin t}{1+\sqrt t}$.

#Q 3.5 17(ii)
Q: Find $\dfrac{d}{dx}\displaystyle\int_{ax}^{bx}\frac{1}{1+t^2}\,dt$.
T: u3-ftc1
S: $f(t)=\dfrac1{1+t^2}$, upper limit $bx$ (derivative $b$), lower limit $ax$ (derivative $a$).
C: u3-ftc1
X: The integral equals $F(bx)-F(ax)$, where $F'=f$.
S: $f(bx)\cdot b-f(ax)\cdot a$.
X: Chain rule: $\dfrac{d}{dx}F(bx)=f(bx)\cdot b$ and $\dfrac{d}{dx}F(ax)=f(ax)\cdot a$.
X: $f(bx)=\dfrac1{1+b^2x^2}$ and $f(ax)=\dfrac1{1+a^2x^2}$.
A: $\frac{b}{1+b^2x^2}-\frac{a}{1+a^2x^2}$.

#Q 3.6 1
Q: Find the area above the $x$-axis and below the curve $y=(x-2)(3-x)$.
T: u3-area-under
S: Roots $x=2$ and $x=3$; between them $y>0$ (for example $y(2.5)=0.25$).
C: u3-area-under
X: $y=0$ when $x-2=0$ or $3-x=0$: $x=2$ or $x=3$.
X: $y(2.5)=(0.5)(0.5)=0.25>0$: the arch between the roots is above the axis.
S: Area $=\displaystyle\int_2^3(x-2)(3-x)\,dx=\int_2^3(-x^2+5x-6)\,dx=\left[-\tfrac{x^3}3+\tfrac52x^2-6x\right]_2^3$.
X: $(x-2)(3-x)=3x-x^2-6+2x=-x^2+5x-6$.
X: $\displaystyle\int(-x^2+5x-6)\,dx=-\frac{x^3}3+\frac{5x^2}2-6x$.
S: $=\left(-9+\tfrac{45}2-18\right)-\left(-\tfrac83+10-12\right)=-\tfrac92+\tfrac{14}3=\tfrac16$.
P: {"x":[1,4],"y":[-1,1],"step":0.5,"ystep":0.25,"fn":[{"f":"(x-2)*(3-x)","label":"y = (x−2)(3−x)","at":3.3}],"shade":[{"f":"(x-2)*(3-x)","g":"0","a":2,"b":3}]}
X: At $3$: $-\tfrac{27}3+\tfrac{45}2-18=-9+22.5-18=-4.5=-\tfrac92$.
X: At $2$: $-\tfrac83+10-12=-\tfrac83-2=-\tfrac{14}3$.
X: $-\tfrac92+\tfrac{14}3=\dfrac{-27+28}{6}=\dfrac16$.
A: $\frac16$ square units.

#Q 3.6 3(i)
Q: Sketch the region bounded by $y=2x$ and $y=x^2$ and find its area.
ref: printed as Q2(i)
T: u3-area-between
S: Intersections: $x^2=2x\Rightarrow x(x-2)=0\Rightarrow x=0,2$.
C: f-zero-product
X: Set the two $y$'s equal: $x^2=2x$.
X: $x^2-2x=0\Rightarrow x(x-2)=0\Rightarrow x=0$ or $x=2$.
S: On $(0,2)$ the line is above (e.g. at $x=1$: $2>1$). Area $=\displaystyle\int_0^2(2x-x^2)\,dx=\left[x^2-\tfrac{x^3}3\right]_0^2=4-\tfrac83$.
C: u3-area-between
P: {"x":[-0.5,2.6],"y":[-0.5,5],"step":0.5,"ystep":1,"fn":[{"f":"2*x","label":"y = 2x","at":2.2},{"f":"x*x","label":"y = x²","at":2.15}],"shade":[{"f":"2*x","g":"x*x","a":0,"b":2}],"pts":[[0,0,"(0,0)"],[2,4,"(2,4)"]]}
X: Area between curves = $\displaystyle\int(\text{top}-\text{bottom})\,dx$; top is $2x$.
X: $\left[x^2-\tfrac{x^3}3\right]$ at $2$: $4-\tfrac83=\tfrac43$; at $0$: $0$.
A: $\frac43$ square units.

#Q 3.6 3(ii)
Q: Sketch the region bounded by $y=\sqrt x$ and $y=x^2$ and find its area.
ref: printed as Q2(ii)
T: u3-area-between
S: Intersections: $\sqrt x=x^2\Rightarrow x=x^4\Rightarrow x(x^3-1)=0\Rightarrow x=0,1$.
X: Square both sides: $x=x^4$.
X: $x^4-x=0\Rightarrow x(x^3-1)=0\Rightarrow x=0$ or $x^3=1\Rightarrow x=1$.
S: On $(0,1)$, $\sqrt x>x^2$. Area $=\displaystyle\int_0^1(\sqrt x-x^2)\,dx=\left[\tfrac23x^{3/2}-\tfrac{x^3}3\right]_0^1=\tfrac23-\tfrac13$.
C: u3-area-between
P: {"x":[-0.2,1.4],"y":[-0.2,1.4],"step":0.2,"fn":[{"f":"sqrt(x)","label":"y = √x","dom":[0,1.4],"at":1.25},{"f":"x*x","label":"y = x²","at":1.12}],"shade":[{"f":"sqrt(x)","g":"x*x","a":0,"b":1}]}
X: Test $x=\tfrac14$: $\sqrt{\tfrac14}=\tfrac12$ and $\left(\tfrac14\right)^2=\tfrac1{16}$; so $\sqrt x$ is on top.
X: $\displaystyle\int x^{1/2}dx=\frac23x^{3/2}$ and $\displaystyle\int x^2dx=\frac{x^3}3$.
X: At $1$: $\tfrac23-\tfrac13=\tfrac13$; at $0$: $0$.
A: $\frac13$ square unit.

#Q 3.6 4
Q: Find the area of the region bounded by $y=|x-3|$, $x=2$, $x=4$ and the $x$-axis.
ref: printed as Q3
T: u3-area-under, u3-abs-integral
S: Split at $x=3$: $\displaystyle\int_2^3(3-x)\,dx+\int_3^4(x-3)\,dx$.
C: u3-abs-integral
X: $|x-3|=3-x$ when $x\le3$ and $x-3$ when $x\ge3$.
S: Each is $\tfrac12$ (two triangles with base 1 and height 1).
X: $\left[3x-\tfrac{x^2}2\right]_2^3=\left(9-\tfrac92\right)-(6-2)=\tfrac92-4=\tfrac12$.
X: $\left[\tfrac{x^2}2-3x\right]_3^4=(8-12)-\left(\tfrac92-9\right)=-4+\tfrac92=\tfrac12$.
X: Total $\tfrac12+\tfrac12=1$.
A: $1$ square unit.

#Q 3.6 5
Q: Find the area of the region bounded by $y=x^2-6x+8$, $x=2$, $x=4$ and the $x$-axis.
ref: printed as Q4
T: u3-area-under
S: $x^2-6x+8=(x-2)(x-4)$ is negative between $2$ and $4$, so the region lies below the axis.
C: f-factor
X: Two numbers with product 8 and sum $-6$: $-2,-4$.
X: At $x=3$: $(1)(-1)=-1<0$, so the curve is below the axis between 2 and 4.
S: $\displaystyle\int_2^4(x^2-6x+8)\,dx=\left[\tfrac{x^3}3-3x^2+8x\right]_2^4=\tfrac{16}3-\tfrac{20}3=-\tfrac43$.
C: u3-area-under
X: $\displaystyle\int(x^2-6x+8)\,dx=\frac{x^3}3-3x^2+8x$.
X: At $4$: $\tfrac{64}3-48+32=\tfrac{64}3-16=\tfrac{16}3$.
X: At $2$: $\tfrac83-12+16=\tfrac83+4=\tfrac{20}3$.
X: $\tfrac{16}3-\tfrac{20}3=-\tfrac43$.
S: Area is the absolute value: $\tfrac43$.
X: A region below the axis gives a negative integral; area is always positive.
A: $\frac43$ square units.

#Q 3.6 6
Q: Find the area of the region bounded by $x=9-y^2$ and the $y$-axis.
ref: printed as Q5
T: u3-area-y
S: The curve meets the $y$-axis ($x=0$) where $y^2=9$: $y=\pm3$. Between these, $x=9-y^2\ge0$.
C: u3-area-y
X: $x=0\Rightarrow9-y^2=0\Rightarrow y^2=9\Rightarrow y=\pm3$.
X: At $y=0$: $x=9>0$, so the curve is to the right of the $y$-axis between $y=-3$ and $y=3$.
S: Area $=\displaystyle\int_{-3}^3(9-y^2)\,dy=\left[9y-\tfrac{y^3}3\right]_{-3}^3=18-(-18)=36$.
X: Area $=\displaystyle\int(\text{right}-\text{left})\,dy=\int_{-3}^3\left[(9-y^2)-0\right]dy$.
X: At $3$: $27-9=18$. At $-3$: $-27+9=-18$.
X: $18-(-18)=36$.
A: $36$ square units.

#Q 3.6 7
Q: Find the ratio of the areas of the regions bounded by $y=x^2-4x+3$ and the coordinate axes.
ref: printed as Q6
T: u3-area-under
S: $y=(x-1)(x-3)$: roots $1$ and $3$; $y$-intercept $3$.
C: f-factor
X: $x^2-4x+3$: product 3, sum $-4$: $(x-1)(x-3)$.
X: Roots $x=1$ and $x=3$; at $x=0$: $y=3$.
S: Region 1 (between the curve and both axes, $0\le x\le1$, above the axis): $\displaystyle\int_0^1(x^2-4x+3)\,dx=\tfrac13-2+3=\tfrac43$.
X: $\displaystyle\int(x^2-4x+3)\,dx=\frac{x^3}3-2x^2+3x$.
X: At $1$: $\tfrac13-2+3=\tfrac43$; at $0$: $0$.
S: Region 2 (between the curve and the $x$-axis, $1\le x\le3$, below): $\displaystyle\int_1^3(x^2-4x+3)\,dx=-\tfrac43$, area $\tfrac43$.
C: u3-area-under
X: At $3$: $9-18+9=0$; at $1$: $\tfrac43$.
X: $0-\tfrac43=-\tfrac43$; the region is below the axis, so its area is $\tfrac43$.
X: $\tfrac43:\tfrac43=1:1$.
A: The areas are equal: ratio $1:1$.

#Q 3.6 8
Q: For $f(x)=2x$ on $[0,3]$ find (a) the signed area, (b) the total area, (c) explain why they are equal.
ref: printed as Q7
T: u3-signed-area
S: (a) Signed area $=\displaystyle\int_0^32x\,dx=[x^2]_0^3=9$.
C: u3-signed-area
X: $\displaystyle\int2x\,dx=x^2$; $3^2-0^2=9$.
S: (b) $f(x)=2x\ge0$ on $[0,3]$, so the total area $\int_0^3|2x|\,dx$ is also $9$.
X: $|2x|=2x$ when $x\ge0$, so the two integrals are the same.
S: (c) They are equal because the graph never goes below the $x$-axis on $[0,3]$, so there are no negative parts to cancel.
A: (a) 9 (b) 9 (c) $f\ge0$ on $[0,3]$.

#Q 3.6 9
Q: Find the area of the region bounded by $y=(x-1)(x+1)(x-2)$ and the $x$-axis.
ref: printed as Q8
T: u3-area-under
S: Roots $-1,1,2$. Expand: $y=x^3-2x^2-x+2$. Sign: positive on $(-1,1)$ (e.g. $y(0)=2$), negative on $(1,2)$.
C: f-expand
X: $(x-1)(x+1)=x^2-1$; times $(x-2)$: $x^3-2x^2-x+2$.
X: Test $x=0$: $2>0$. Test $x=1.5$: $(0.5)(2.5)(-0.5)=-0.625<0$.
S: $\displaystyle\int_{-1}^1y\,dx=\left[\tfrac{x^4}4-\tfrac{2x^3}3-\tfrac{x^2}2+2x\right]_{-1}^1=\tfrac{13}{12}+\tfrac{19}{12}=\tfrac83$.
X: $F(x)=\dfrac{x^4}4-\dfrac{2x^3}3-\dfrac{x^2}2+2x$.
X: $F(1)=\tfrac14-\tfrac23-\tfrac12+2=\tfrac{3-8-6+24}{12}=\tfrac{13}{12}$.
X: $F(-1)=\tfrac14+\tfrac23-\tfrac12-2=\tfrac{3+8-6-24}{12}=-\tfrac{19}{12}$.
X: $F(1)-F(-1)=\tfrac{13}{12}+\tfrac{19}{12}=\tfrac{32}{12}=\tfrac83$.
S: $\displaystyle\int_1^2y\,dx=\tfrac23-\tfrac{13}{12}=-\tfrac5{12}$, area $\tfrac5{12}$.
C: u3-area-under
X: $F(2)=4-\tfrac{16}3-2+4=6-\tfrac{16}3=\tfrac23$.
X: $F(2)-F(1)=\tfrac{8}{12}-\tfrac{13}{12}=-\tfrac5{12}$.
S: Total: $\tfrac83+\tfrac5{12}=\tfrac{37}{12}$.
P: {"x":[-1.5,2.5],"y":[-1,2.5],"step":0.5,"fn":[{"f":"(x-1)*(x+1)*(x-2)","label":"y","at":2.3}],"shade":[{"f":"(x-1)*(x+1)*(x-2)","g":"0","a":-1,"b":2}]}
X: $\tfrac83=\tfrac{32}{12}$, so the total is $\tfrac{32+5}{12}=\tfrac{37}{12}$.
A: $\frac{37}{12}$ square units.

#Q 3.6 10
Q: Find the area of the region bounded by $y=x+1$ and $y^2=2x+10$.
ref: printed as Q9
T: u3-area-y
S: Use $y$ as the variable: line $x=y-1$, parabola $x=\dfrac{y^2-10}2$.
C: u3-area-y
X: $y=x+1\Rightarrow x=y-1$.
X: $y^2=2x+10\Rightarrow x=\dfrac{y^2-10}2$.
Y: Writing both as $x$ in terms of $y$ avoids splitting the region.
S: Intersections: $y^2=2(y-1)+10\Rightarrow y^2-2y-8=0\Rightarrow y=4$ or $y=-2$.
C: f-factor
X: $y^2=2(y-1)+10=2y+8\Rightarrow y^2-2y-8=0$.
X: Product $-8$, sum $-2$: $(y-4)(y+2)=0$.
S: The line is to the right (at $y=0$: $-1>-5$). Area $=\displaystyle\int_{-2}^4\left[(y-1)-\frac{y^2-10}2\right]dy=\int_{-2}^4\left(-\tfrac{y^2}2+y+4\right)dy$.
X: At $y=0$: line $x=-1$, parabola $x=-5$, so the line is to the right.
X: $(y-1)-\dfrac{y^2-10}2=y-1-\dfrac{y^2}2+5=-\dfrac{y^2}2+y+4$.
S: $=\left[-\tfrac{y^3}6+\tfrac{y^2}2+4y\right]_{-2}^4=\tfrac{40}3+\tfrac{14}3=18$.
X: $F(y)=-\dfrac{y^3}6+\dfrac{y^2}2+4y$.
X: $F(4)=-\tfrac{64}6+8+16=24-\tfrac{32}3=\tfrac{40}3$.
X: $F(-2)=\tfrac86+2-8=\tfrac43-6=-\tfrac{14}3$.
X: $\tfrac{40}3+\tfrac{14}3=\tfrac{54}3=18$.
A: $18$ square units.

#Q 3.7 3
Q: A particle has acceleration $a(t)=12t-36$ and $v(0)=30$. Find (a) $v(t)$, (b) the displacement for $1\le t\le6$, (c) the distance travelled for $1\le t\le6$.
T: u3-motion
S: (a) $v=\int(12t-36)\,dt=6t^2-36t+C$; $v(0)=30\Rightarrow C=30$. So $v=6t^2-36t+30=6(t-1)(t-5)$.
C: u3-motion
X: $\displaystyle\int12t\,dt=6t^2$ and $\displaystyle\int36\,dt=36t$.
X: $v(0)=0-0+C=30$.
X: $6t^2-36t+30=6(t^2-6t+5)=6(t-1)(t-5)$.
S: (b) Displacement $=\displaystyle\int_1^6v\,dt=\left[2t^3-18t^2+30t\right]_1^6=-36-14=-50$.
X: $\displaystyle\int(6t^2-36t+30)\,dt=2t^3-18t^2+30t$.
X: At $6$: $432-648+180=-36$. At $1$: $2-18+30=14$.
X: $-36-14=-50$.
S: (c) $v$ changes sign at $t=5$: $\int_1^5v\,dt=-64$ and $\int_5^6v\,dt=14$. Distance $=64+14=78$.
C: u3-signed-area
X: For $1<t<5$: $v=6(+)(-)<0$, moving backwards. For $t>5$: $v>0$.
X: At $5$: $250-450+150=-50$, so $\int_1^5v=-50-14=-64$.
X: $\int_5^6v=-36-(-50)=14$.
X: Distance adds the sizes: $64+14=78$.
A: (a) $v=6t^2-36t+30$ (b) $-50$ m (c) $78$ m.

#Q 3.7 4
Q: At $t=0$ a particle is at $2$ cm with velocity $5$ cm/s, and $a(t)=3-4(t+2)^{-3}$. Find its velocity and position as functions of $t$.
T: u3-motion
S: $v=\int\left(3-4(t+2)^{-3}\right)dt=3t+2(t+2)^{-2}+C$; $v(0)=\tfrac12+C=5\Rightarrow C=\tfrac92$.
C: u3-motion
X: $\displaystyle\int3\,dt=3t$.
X: $\displaystyle\int-4(t+2)^{-3}dt=-4\cdot\frac{(t+2)^{-2}}{-2}=2(t+2)^{-2}$.
X: $v(0)=0+\dfrac{2}{4}+C=\tfrac12+C$; set equal to 5: $C=\tfrac92$.
S: $s=\int v\,dt=\tfrac32t^2-2(t+2)^{-1}+\tfrac92t+D$; $s(0)=-1+D=2\Rightarrow D=3$.
X: $\displaystyle\int3t\,dt=\tfrac32t^2$ and $\displaystyle\int\tfrac92\,dt=\tfrac92t$.
X: $\displaystyle\int2(t+2)^{-2}dt=2\cdot\frac{(t+2)^{-1}}{-1}=-\frac2{t+2}$.
X: $s(0)=0-\tfrac22+0+D=-1+D$; set equal to 2: $D=3$.
A: $v(t)=3t+\frac{2}{(t+2)^2}+\frac92$ cm/s; $s(t)=\frac32t^2+\frac92t-\frac{2}{t+2}+3$ cm.

#Q 3.7 5
Q: A projectile is fired upward from a height $s_0$ ft with velocity $v_0$ ft/s. Show that $s(t)=-\tfrac12gt^2+v_0t+s_0$.
T: u3-motion
S: Gravity gives $a(t)=-g$ (upward positive). $v=\int-g\,dt=-gt+C$; $v(0)=v_0\Rightarrow C=v_0$.
C: u3-motion
X: Gravity pulls down, and up is positive, so $a=-g$ (constant).
X: $\displaystyle\int-g\,dt=-gt$; at $t=0$, $v=C$, so $C=v_0$.
S: $s=\int(-gt+v_0)\,dt=-\tfrac12gt^2+v_0t+D$; $s(0)=s_0\Rightarrow D=s_0$. $\blacksquare$
X: $\displaystyle\int-gt\,dt=-\tfrac12gt^2$ and $\displaystyle\int v_0\,dt=v_0t$.
X: At $t=0$: $s=D$, so $D=s_0$.
A: $s(t)=-\frac12gt^2+v_0t+s_0$.

#Q 3.7 6
Q: Bacteria grow at a rate proportional to their number. Initially there are 200; after 2 hours there are 1800. Find (a) $N(t)$, (b) the number after 4 hours.
T: u3-growth-model
S: $\dfrac{dN}{dt}=kN\Rightarrow N=200e^{kt}$.
C: u3-growth-model
X: $\dfrac{dN}{N}=k\,dt\Rightarrow\ln N=kt+c\Rightarrow N=Ae^{kt}$.
X: At $t=0$: $N=A=200$.
S: $1800=200e^{2k}\Rightarrow e^{2k}=9\Rightarrow e^k=3$. So $N=200\cdot3^t$.
X: $1800=200e^{2k}\Rightarrow e^{2k}=9$.
X: $(e^k)^2=9\Rightarrow e^k=3$ (positive).
X: $e^{kt}=(e^k)^t=3^t$.
S: $N(4)=200\cdot81=16200$.
X: $3^4=81$ and $200\times81=16200$.
A: (a) $N(t)=200\cdot3^t$ (b) $16200$ bacteria.

#Q 3.7 8
Q: Find the integer $b$ for which the average value of $f(x)=2+4x-3x^2$ on $[2,b]$ equals $-7$.
T: u3-average-value, f-factor
S: $\dfrac{1}{b-2}\displaystyle\int_2^b(2+4x-3x^2)\,dx=-7$, and $\int_2^b=\left[2x+2x^2-x^3\right]_2^b=-b^3+2b^2+2b-4$.
C: u3-average-value
X: Average value $=\dfrac{1}{b-a}\displaystyle\int_a^bf(x)\,dx$.
X: Antiderivative of $2+4x-3x^2$: $2x+2x^2-x^3$.
X: At $b$: $2b+2b^2-b^3$. At $2$: $4+8-8=4$.
S: $-b^3+2b^2+2b-4=-7(b-2)\Rightarrow b^3-2b^2-9b+18=0$.
X: Multiply both sides by $b-2$: $-b^3+2b^2+2b-4=-7b+14$.
X: Bring everything to one side: $-b^3+2b^2+9b-18=0$; multiply by $-1$.
S: Group: $b^2(b-2)-9(b-2)=(b-2)(b-3)(b+3)=0$.
C: f-factor
X: First two terms: $b^2(b-2)$. Last two: $-9b+18=-9(b-2)$.
X: $(b-2)(b^2-9)=(b-2)(b-3)(b+3)$.
S: $b>2$ for the interval to make sense, so $b=3$.
X: $b=2$ gives a zero-width interval; $b=-3$ is less than 2. Only $b=3$ works.
A: $b=3$.

#Q 3.7 9
Q: If $\displaystyle\int_0^2f(x)\,dx=5$ and the average value of $f$ on $[0,4]$ is twice its average value on $[0,2]$, find $\displaystyle\int_2^4f(x)\,dx$.
T: u3-average-value, u3-def-properties
S: Average on $[0,2]$ $=\tfrac52$. Average on $[0,4]$ $=2\cdot\tfrac52=5$, so $\int_0^4f=4\times5=20$.
C: u3-average-value
X: Average on $[0,2]$: $\dfrac{1}{2-0}\cdot5=\dfrac52$.
X: Average on $[0,4]$ is twice that: $5$.
X: $\dfrac14\displaystyle\int_0^4f=5\Rightarrow\int_0^4f=20$.
S: $\int_2^4f=\int_0^4f-\int_0^2f=20-5$.
C: u3-def-properties
X: $\displaystyle\int_0^4f=\int_0^2f+\int_2^4f$, so $\displaystyle\int_2^4f=20-5=15$.
A: $\int_2^4f(x)\,dx=15$.

#Q 3.7 13
Q: A drug is given every 8 hours; one dose gives concentration $C(t)=12e^{-0.2t}$. (a) Doses at $t=0,8,16$: find the contributions at $t=10$ and the total. (b) A student uses $12e^{-0.2\times10}\approx1.624$ as the concentration at $t=10$. What is wrong? (c) Find the concentration just before and just after the third dose ($t=16$). (d) Write $C_{\text{total}}(t)$ for $16\le t\le24$.
T: u3-dosage
S: (a) At $t=10$ two doses have been given: first $12e^{-0.2(10)}=12e^{-2}\approx1.624$; second $12e^{-0.2(10-8)}=12e^{-0.4}\approx8.044$. The third dose has not been given yet. Total $\approx9.67$.
C: u3-dosage
X: Dose 1 (given at $t=0$) has been working for 10 hours: $12e^{-0.2\times10}=12e^{-2}$.
X: $e^{-2}\approx0.1353$, so $12\times0.1353\approx1.624$.
X: Dose 2 (given at $t=8$) has been working for $10-8=2$ hours: $12e^{-0.4}\approx12\times0.6703\approx8.044$.
X: $1.624+8.044=9.668\approx9.67$.
S: (b) The student counted only the first dose and forgot the contribution of the second dose given at $t=8$.
S: (c) Just before $t=16$: $12e^{-3.2}+12e^{-1.6}\approx0.489+2.423=2.912$. Just after: add the new dose $12$: $\approx14.912$.
X: Just before 16: dose 1 has worked 16 hours, $12e^{-3.2}\approx12\times0.0408\approx0.489$.
X: Dose 2 has worked 8 hours, $12e^{-1.6}\approx12\times0.2019\approx2.423$.
X: $0.489+2.423=2.912$; the third dose adds a fresh $12e^0=12$.
S: (d) $C_{\text{total}}(t)=12e^{-0.2t}+12e^{-0.2(t-8)}+12e^{-0.2(t-16)}$ for $16\le t\le24$.
X: Each dose given at time $T$ contributes $12e^{-0.2(t-T)}$ once $t\ge T$.
X: For $16\le t\le24$ all three doses ($T=0,8,16$) are active.
A: (a) $1.624+8.044\approx9.67$ (b) missed the second dose (c) $\approx2.91$ before, $\approx14.91$ after (d) $12e^{-0.2t}+12e^{-0.2(t-8)}+12e^{-0.2(t-16)}$.
`);

M12.addMCQs(3, String.raw`
#M
c: u3-standard-integrals
Q: $\displaystyle\int\frac{dx}{x}=$
O: $\frac{x^0}{0}+c$
O*: $\ln|x|+c$
O: $-\frac{1}{x^2}+c$
O: $x\ln x+c$
E: The power rule fails for $n=-1$; the answer is $\ln|x|$.

#M
c: u3-standard-integrals
Q: $\displaystyle\int\sec^2x\,dx=$
O*: $\tan x+c$
O: $\sec x\tan x+c$
O: $\frac{\sec^3x}{3}+c$
O: $-\cot x+c$
E: $(\tan x)'=\sec^2x$.

#M
c: u3-standard-integrals
Q: $\displaystyle\int a^x\,dx=$
O: $a^x\ln a+c$
O*: $\dfrac{a^x}{\ln a}+c$
O: $\dfrac{a^{x+1}}{x+1}+c$
O: $xa^{x-1}+c$
E: Since $(a^x)'=a^x\ln a$, divide by $\ln a$.

#M
c: u3-integral-rules
Q: $\displaystyle\int\frac{f'(x)}{f(x)}\,dx=$
O: $\frac{1}{f(x)}+c$
O*: $\ln|f(x)|+c$
O: $f(x)f'(x)+c$
O: $\frac{[f(x)]^2}{2}+c$
E: Derivative over function gives a logarithm.

#M
c: u3-integral-rules
Q: $\displaystyle\int\cos(3x+1)\,dx=$
O: $\sin(3x+1)+c$
O*: $\frac13\sin(3x+1)+c$
O: $3\sin(3x+1)+c$
O: $-\frac13\sin(3x+1)+c$
E: Linear inside: divide by the coefficient of $x$.

#M
c: u3-trig-integrals
Q: $\displaystyle\int\tan^2x\,dx=$
O: $\frac{\tan^3x}{3}+c$
O*: $\tan x-x+c$
O: $\sec^2x+c$
O: $\tan x+x+c$
E: $\tan^2x=\sec^2x-1$.

#M
c: u3-special-forms
Q: $\displaystyle\int\frac{dx}{a^2+x^2}=$
O: $\tan^{-1}\frac xa+c$
O*: $\frac1a\tan^{-1}\frac xa+c$
O: $\frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right|+c$
O: $\sin^{-1}\frac xa+c$
E: The $\frac1a$ in front is essential.

#M
c: u3-special-forms
Q: $\displaystyle\int\frac{dx}{\sqrt{a^2-x^2}}=$
O*: $\sin^{-1}\frac xa+c$
O: $\frac1a\sin^{-1}\frac xa+c$
O: $\cos^{-1}\frac ax+c$
O: $\ln|x+\sqrt{a^2-x^2}|+c$
E: Standard result from $x=a\sin\theta$.

#M
c: u3-by-parts
Q: The integration by parts formula is
O: $\int u\,dv=uv+\int v\,du$
O*: $\int u\,dv=uv-\int v\,du$
O: $\int u\,dv=u\,dv-v\,du$
O: $\int u\,dv=\int u\,du\int v\,dv$
E: It comes from integrating the product rule.

#M
c: u3-by-parts
Q: $\displaystyle\int xe^x\,dx=$
O: $\frac{x^2}{2}e^x+c$
O: $xe^x+c$
O*: $xe^x-e^x+c$
O: $xe^x+e^x+c$
E: Parts with $u=x$, $dv=e^x\,dx$: $xe^x-\int e^x\,dx$.

#M
c: u3-ex-pattern
Q: $\displaystyle\int e^x\left(\frac1x-\frac1{x^2}\right)dx=$
O*: $\dfrac{e^x}{x}+c$
O: $e^x\ln x+c$
O: $\dfrac{e^x}{x^2}+c$
O: $-\dfrac{e^x}{x}+c$
E: $f=\frac1x$ and $f'=-\frac1{x^2}$, so the answer is $e^xf$.

#M
c: u3-partial-fractions
Q: The partial-fraction form of $\dfrac{2x+3}{(x-1)(x^2+4)}$ is
O: $\frac A{x-1}+\frac B{x^2+4}$
O*: $\frac A{x-1}+\frac{Bx+C}{x^2+4}$
O: $\frac A{x-1}+\frac B{x+2}+\frac C{x-2}$
O: $\frac{Ax+B}{x-1}+\frac C{x^2+4}$
E: An irreducible quadratic factor needs a linear numerator.

#M
c: u3-definite
Q: $\displaystyle\int_0^1x^2\,dx=$
O: $1$
O: $\frac12$
O*: $\frac13$
O: $\frac23$
E: $\left[\frac{x^3}{3}\right]_0^1=\frac13$.

#M
c: u3-def-properties
Q: $\displaystyle\int_b^af(x)\,dx$ equals
O: $\int_a^bf(x)\,dx$
O*: $-\int_a^bf(x)\,dx$
O: $0$
O: $2\int_a^bf(x)\,dx$
E: Reversing the limits changes the sign.

#M
c: u3-even-odd
Q: $\displaystyle\int_{-3}^3x^5\cos x\,dx=$
O*: $0$
O: $2\int_0^3x^5\cos x\,dx$
O: $3^6$
O: $-1$
E: $x^5\cos x$ is odd, so the integral over a symmetric interval is zero.

#M
c: u3-king-property
Q: For any continuous $f$, $\displaystyle\int_0^af(x)\,dx=$
O: $\int_0^af(x-a)\,dx$
O*: $\int_0^af(a-x)\,dx$
O: $\int_0^af(-x)\,dx$
O: $-\int_0^af(a-x)\,dx$
E: Substitute $u=a-x$ and flip the limits back.

#M
c: u3-ftc1
Q: $\dfrac{d}{dx}\displaystyle\int_0^x\sqrt{1+t^3}\,dt=$
O*: $\sqrt{1+x^3}$
O: $\sqrt{1+t^3}$
O: $\frac{3x^2}{2\sqrt{1+x^3}}$
O: $0$
E: The fundamental theorem returns the integrand at the upper limit.

#M
c: u3-area-under
Q: The area between $y=x^2-1$ and the $x$-axis from $x=-1$ to $x=1$ is
O: $-\frac43$
O*: $\frac43$
O: $\frac23$
O: $0$
E: $\int_{-1}^1(x^2-1)\,dx=-\frac43$; area is the absolute value.

#M
c: u3-average-value
Q: The average value of $f(x)=x$ on $[0,4]$ is
O: $4$
O*: $2$
O: $8$
O: $1$
E: $\frac14\int_0^4x\,dx=\frac14\cdot8=2$.

#M
c: u3-motion
Q: If $v(t)$ is the velocity, $\displaystyle\int_{t_1}^{t_2}|v(t)|\,dt$ gives the
O: displacement
O*: distance travelled
O: acceleration
O: average velocity
E: Taking the absolute value counts motion in both directions as positive.
`);
