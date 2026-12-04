# Maths 12 Study (Lahore Board)

A study website for **Class 12 Mathematics** (Punjab Curriculum and Textbook Board, used by BISE Lahore), built for the **2026–27 syllabus**. The portions that the board removed from the syllabus are not included anywhere on the site.

**Live site:** <https://saadbinwaqas949.github.io/class12-maths-study/> (GitHub Pages, deployed from `main`; every push updates it within a minute or two).

## What it does

- **Three modes, switchable at any moment** (header switch or keys `1` `2` `3`), without reloading or losing your place:
  - **Review**: the solution steps, with explanations only on genuinely tricky steps.
  - **Study**: every step with a short reason; tap a step for the full explanation.
  - **Deep study**: before the question, a guided path through every topic it uses, starting from the basics (with examples and common mistakes); then a fully explained solution in which every step is also worked **line by line** (a, b, c, …), each line with its own small calculation or reason.
- **Study layout (desktop)**: solution steps on the left, the topics used by the question on the right. Open the topics you need, or press **I know this** to skip one. Click any step for *How did we get this?*, which also shows that step's line-by-line working.
- **Practice mode** (`P`): hides the solution so you can work in your notebook, with hints, one-step-at-a-time reveal and the topic panel still available.
- **Concept library**: every topic from basic algebra and trigonometry up to each unit, adapted to the current mode.
- **Formula sheet**: every formula the included exercises use, by unit and exercise (Unit 1 → Exercise 1.1, 1.2, …), each card with tips and the mistakes to avoid, links to the questions that use it and to its lesson. Searchable across all units, printable per unit, and reachable from each unit page, each question ("Formulas for Exercise …") and the site search.
- **Quiz**: board-style MCQs with explanations, including a 20-question quiz that follows the paper pattern's unit split, unit quizzes, quick checks per question, and a "revise my weak topics" mode.
- **Mock paper**: a full paper on the board pattern built from the included exercise questions, printable, with links to each solution.
- **Phone and tablet layout** (screens up to 900px wide): a bottom tab bar for the sections; on a question, a bottom bar with Prev / Topics / Next, where the topics open in a sheet that closes with ✕, a tap outside, a downward swipe or the phone's back button. Search opens full width, graphs are drawn on a smaller canvas so their labels stay readable, and a formula too wide for the screen scrolls sideways inside its own box instead of the page.
- Progress (done, starred, known topics, quiz history) is saved in the browser.
- Visits are counted with [GoatCounter](https://www.goatcounter.com/) (no cookies, no personal data), one count per visit; the stats are at <https://saad949.goatcounter.com>.

## Run it

It is a static site with no build step. Serve the folder with any static server, for example:

```powershell
python -m http.server 5173
```

then open <http://localhost:5173>. Opening `index.html` directly from disk also works in most browsers.

## Project layout

| Path | What it is |
| --- | --- |
| `index.html` | Page shell and script order |
| `assets/js/core.js` | Content parser and the Markdown + KaTeX renderer |
| `assets/js/plot.js` | Small SVG graph plotter used by the solutions |
| `assets/js/app.js` | State, routing and all views (home, unit, question, concepts, quiz, mock paper) |
| `assets/css/app.css` | Dark theme and animations |
| `assets/vendor/katex/` | KaTeX (math rendering), vendored so the site works offline |
| `content/units.js` | Unit and exercise list |
| `content/foundations.js` | Basic concepts shared by all units |
| `content/uNN.js` | One file per unit: concepts, solved questions and MCQs |
| `content/formulas.js` | The formula sheet, grouped by exercise |
| `tools/validate.mjs` | Checks every content file: references, prerequisite cycles, plots and KaTeX |
| `tools/check-excluded.mjs` | Fails if any removed question, removed topic or fingerprint of removed content appears (`--selftest` proves it catches violations) |

### Content format

Content files use a small line-based format inside `String.raw` templates, so LaTeX needs no escaping:

```text
#Q 1.1 3                      exercise and question number
Q: Find an equation of ...    the question
T: u1-quad-from-graph         topics (concept ids) shown on the right
S: Roots -1 and -2 give ...   a solution step (shown in every mode)
W: A root x = r gives ...     why this step works (Study mode, tricky steps in Review)
D: ...                        extra detail for "How did we get this?"
X: 2x^2 = 8, so x^2 = 4       one line of working for the step above (several allowed)
Y: Divide both sides by 2.    reason for the X line just above it (optional)
C: u1-quad-factored           concept used by this step
!:                            marks the step as tricky
P: {"x":[-3,3], "fn":[...]}   a graph (JSON spec for plot.js)
A: y = (x+1)(x+2)             final answer
```

Concepts use `#C id Title` with `pre:` (prerequisites), `R:` (summary), `F:` (formulas), `B:` (explanation), `X:` (deeper detail), `E:` (examples) and `M:` (common mistakes). MCQs use `#M` with `Q:`, `O:` options (`O*:` marks the correct one) and `E:` (explanation). Formula-sheet cards use `#F <exercise> Title` with `F:` (the formula, several allowed), `N:` (what the letters mean), `T:` (tips), `!:` (common mistakes) and `c:` (concept ids, which link the lesson and the exercise's questions that use it); the validator requires every exercise with questions to have at least one card.

Check content after editing (runs the validator, the exclusion check and its self-test):

```powershell
npm test
```

## Removed syllabus (2026–27)

Every exercise question, example and topic on the board's exclusion notice is left out. `npm test` runs `tools/check-excluded.mjs`, which fails if any removed question, removed topic or "fingerprint" of removed content appears anywhere. A self-test plants four violations (one of them in a formula card) and checks that all four are caught. Each unit page lists the question numbers the board removed, so students following the book know what to skip.

Numbering follows the book. Where the book prints the same number twice (Ex 2.5, 3.6, 9.1, 9.2), questions are counted in order, as the board does, and the question page says how it is printed.

Judgment calls (easy to change if you disagree):

- **Ex 1.3 Q2** is covered in full, including the graph of $\sin^{-1}x$ in parts (ii) and (iii): the board kept this Unit 1 question. The graph section of Unit 9 (figures 9.1 to 9.15) stays out.
- **Ex 4.1 Q7 and Ex 4.3 Q11** are RL/RC circuit questions. "Flow of electricity in series circuits" is removed, so they are left out.
- Theory whose exercise questions were all removed (consumer/producer surplus, volumes of revolution, moment of inertia, velocity and acceleration vectors in 11.5) has no lessons on the site.

## Corrections to the printed book

Where the book (or a common answer key) has a misprint, the question page says so and solves the intended question:

- Ex 1.2 Q8(ii): $\coth^{-1}x=\frac12\ln\frac{x+1}{x-1}$ (the printed $\frac{1+x}{1-x}$ is negative for $|x|>1$).
- Ex 1.4 Q2(iii): the answer is $[3,5)$ ($x=5$ gives $\log_2 0$); Q2(iv): $(3-\sqrt5,1)\cup(3,3+\sqrt5)$.
- Ex 2.1 Q14: $\frac{dy}{dx}=+\frac{b^2x}{a^2y}$ (the printed minus sign is wrong; checked by implicit differentiation).
- Ex 4.2 Q24: the intended problem is $(y+\sqrt{x^2+y^2})\,dx-x\,dy=0$ with $y=0$ at $x=1$.
- Ex 6.5 Q15: no normal of $\frac{x^2}9-\frac{y^2}{16}=1$ has slope 2 (every normal's slope lies between $-\frac34$ and $\frac34$).
- Ex 8.2 Q3(iii): the root of $x^3+2x-5=0$ is $1.3283$ (2.0946 belongs to $x^3-2x-5=0$).
- Ex 9.2 Q14: $2\tan^{-1}x=\cos^{-1}\frac{1-x^2}{1+x^2}$ holds for $x\ge0$.

All answers were checked numerically or symbolically (SymPy) before being written up.

## Sources

- Textbook: Mathematics 12 (new syllabus), Punjab Curriculum and Textbook Board.
- Removed syllabus: the board's notice of excluded content for 2026–27.
- Paper pattern: the board's 2026–27 Mathematics paper pattern.

All solutions and explanations on this site were written for it. Where the printed book has a misprint, the question page says so and solves the intended question.
