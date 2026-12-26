# Statics 22 teacher solutions

[Summary](SUMMARY.md) · [Sources](SOURCES.md) · [Figures](FIGURES.md) · [Methodology](METHODOLOGY.md)

Calculations use cards at `d190930`. Answers depend on the stated models. The right column gives caveats and recommendations. P0 resolve before assignment, P1 next edit, P2 improvement. H and M mean high and medium confidence in the recommendation. [verify.py](verify.py) checks calculations under these assumptions.

Assume g = 10 m/s², rigid rods, light suspensions, point loads and ideal supports. Material unstated assumptions appear below. Use N, N·m, kg and m unless g or cm are specified. For planar equilibrium, both component sums and the moment sum vanish. A smooth surface reacts normally. The force on a support opposes its force on the body. Rod weight acts at midpoint **only with appropriate mass distribution**. Prefer exact answers unless precision is specified. Decimals are for reference.

## A. Choosing the support

Measure x from the left end. For parallel forces R = gΣmᵢ upward. About the left end R x = gΣmᵢxᵢ. Independently take moments about the support to eliminate its reaction.

| ID | Calculation | Answer | Assessment and action |
|---|---|---|---|
| 14420 | From heavy end 3x = 1(1−x), R = 40. Coordinate from left 3/4. | 25 cm from 3 kg | P1 H. “On opposite sides” leaves positions open. Specify separate end suspensions. Distinguish unknown from node hint’s coordinate measured from m₁. |
| 14421 | 3·0.25 = m₂·0.75, R = 40. | 1 kg | P1 H. Assume first suspension at end and single support. Plural supports allow other reactions and arms. State equilibrium goal. |
| 14423 | 7x = 2(1−x) + (0.5−x), R = 100. System center of mass (2 + 0.5)/10. | 25 cm from 7 kg | P1 H. Require ends and uniformity. Rod center c instead of 0.5 gives (2+c)/10. |
| 14422 | 7·0.25 = 1·0.25 + m₂·0.75, R = 100. | 2 kg | P1 H. Specify single support, first load at end, equilibrium and center of mass. At c = 0.65 m result would be 1.8 kg. |
| 150010 | 10.5x = 2·0.5 + 0.5·0.36 + 0.5·1. Check 7.5·0.16 = 2·0.34 + 0.5·0.20 + 0.5·0.84. R = 105. | 16 cm from m₁ | P1 H. Specify uniformity and outer end suspensions. Give 36 cm directly from m₁. Since x < 36 cm, m₂ and m₃ moments act in the same sense. |
| 14419 | After zeroing empty scales Pa = 40b, Pb = 10a. Multiplication gives P² = 400, a/b = 2 with these labels. | 20 N | P0 H. Identify 40 and 10 N as weights successively balancing the body after swapping sides. The resting body’s own weight is independent of pan. Without calibration there is an unknown extra moment. |

The pivot reaction acts upward and equals instrument weight plus 60 or 30 N in the two trials. Writing both equations as left moment = right moment gives 10a = Pb for the second. The node’s division instruction works in this order.

## B. Hinge, winch and lifting

Five related problems hinge at the left end with F upward at the right. For a horizontal rod FL = Mgb + mgL/2, Rᵧ = (M+m)g − F, Rₓ = 0. Check about the right end with RᵧL = Mg(L−b) + mgL/2. During quasistatic lifting before vertical, every vertical force arm shares the cosine of inclination. Low speed alone is insufficient. Neglect accelerations and inertial moments. Compare the [2022 sample](SOURCES.md) solution’s explicit approximation.

| ID | Calculation | Answer | Assessment and action |
|---|---|---|---|
| 34599 | F = 750·1.6/4 + 100/2, Rᵧ = 500. | 350 N up | P2 H. Model full solution. Justify T ≈ Mg and quasistatics separately. |
| 93792 | F = 800·1/4 + 200/2, Rᵧ = 700. | 300 N up | P1 H. Keep for transfer. Interpret “slowly” without claiming exactly zero acceleration. |
| 14417 | Mg = (400−100)·4/1, Rᵧ = 1000. | 120 kg | P1 H. Diagram gives force location and sign. Specify ideal hinge and right end for standalone use. |
| 94030 | (350−100)L = 750·1, Rᵧ = 600. | 3 m | P1 H. Text alone lacks direction and point of F. With this figure L > b and F > mg/2. |
| 169712 | b = (350−50)·4/750, Rᵧ = 500. | 1.6 m | P2 H. Inverse of 34599. For given length b measures along rod and equals the moment arm when horizontal. |
| 64973 | Diagram (300−150)L = 1200, Rᵧ = 1200. Note with end forces 1200 = 300(L−1)+300(L/2−1), Rᵧ = 1800. | 8 m by SVG or 4 m by note | P0 H. Withhold until geometry chosen. Reprint figures in 2017 and 2021 support second case. 2021 solution gives 4. |
| 86311 | T = 300, Fl = TR, l = 300·0.15/75. Both forces on shaft downward, axle reaction 375 up as drawn. | 0.60 m | P1 H. Tangential force in rotation plane, no string slip. In perspective, perpendicularity to handle alone is insufficient. |
| r3306 | Fl sin β = mgR = 75 N·m. Minimum at sin β = 1, tangent opposes rotation due to load. | 75 N | P1 H. Never reveal optimal direction before solution. Axle reaction balances vector sum of F and string pull. |
| r3418 | At lift-off α = 0, F₀L = mgL/2, m = 2·400/10. Remaining contact reaction 400 vertical, zero horizontal. | 80 kg for gradual start | P0 H. Restore original variable and support. Require quasistatic lifting. Angular acceleration adds inertia so one graph point no longer suffices. |

**Independent checks.** For 64973 case two about the loaded end, 1800·1 = 300·4 + 300·2. For case one about the free end, 1200·8 = 1200·7 + 300·4. Moving the load off the end in case two adds an unknown. For winch rotation dφ, work Fl dφ equals mgR dφ. For the beam with fixed lower end F L dα = mg d[(L/2)sin α], hence F = 400 cos α. At h = L sin α this becomes 400√(1−h²/L²). A height plot is physically possible but changes the original task. In the original figure the inclined beam’s lower stop reaction has components F sin α right and mg−F cos α up.

## C. Table edge

Let L and M be uniform ruler length and mass, x the **total** overhang and m a point load over the end. Support below supplies only upward reaction (M+m)g through the combined center of mass. This center must stay within the edge, so (ML/2+mL)/(M+m) ≤ L−x. Independently, moments about the edge give M(L/2−x) ≥ mx. Only at the limit does x/L = M/[2(M+m)]. In trial one with limiting m₁ and x = L/4, M = m₁. Elsewhere the resultant reaction need not pass through the edge.

| ID | Calculation | Answer | Assessment and action |
|---|---|---|---|
| 102953 | M = 250 g, x₂ = 60·250/(2·375) cm, x₁ = 15 cm. | 20 cm total overhang | P1 H. Explicit FIPI answer. Additional displacement would give 5 cm. Ask for maximum total overhang. |
| 27741 | M = 250 g, x₂ = 30 cm, x₁ = 22.5 cm. | 7.5 cm additional | P1 H. Measure from first position. After shifting “some distance”, remaining travel depends on that unspecified shift. |
| r51041 | x₁ = 12 cm, M ≥ 250 g. If 250 g is maximum, x₂ = 16 cm. Otherwise depends on M. | Conditionally 1/3 of length | P0 H. Specify “maximum mass is 250 g” in trial one. Otherwise no unique answer. |
| 64701 | M = 100 g. At x₂ = L/3, m₂ = M·(L/6)/(L/3). | 50 g | P1 H. Emphasize 1/3 is total second overhang. Length 90 cm cancels. |
| r37904 | M = 0.25 kg. At limit m₂ = M/2. | 0.125 kg | P1 H. Specify uniformity and extension by one quarter of board length. Keep for unit practice. |

For 102953, 27741, 64701 and r37904, read “no more than” in the usual exam sense as an **exact limit**. Say this explicitly. For all five, an unknown center of mass generally leaves insufficient data. In r51041 even a uniform 500 g ruler supports 250 g in trial one and gives 2/5 of its length (19.2 cm) in trial two. This counters M = 250 g in the [site solution](https://phys-ege.sdamgia.ru/problem?id=51041). A fraction of 1/3 is guaranteed for any M ≥ 250 g and is the smallest limiting fraction. The maximum for a particular ruler is a different question. This conclusion covers the available record. The actual paper for that day is missing.

## D. Two contacts

In the box, suspension distance from top is x and from bottom s = L−x. Left wall pushes right, right wall left, bottom up. Components give N_left = N_right = N and N_bottom = mg. Taking moments at bottom gives N L cos α = mg s sin α, with α from vertical. About the top, mg L sin α = N L cos α + mg x sin α. At 30° the horizontal arm is not L cos 30°.

| ID | Calculation | Answer | Assessment and action |
|---|---|---|---|
| 81710 | s = 2, L = 3, N = 50·(2/3)tan 60°, N_bottom = 50. | 100√3/3 N ≈ 57.74 N | P2 H. Suspension measured from bottom. Do not require rounding to 58 N. |
| 171251 | x = 2(1−15√3/50), N_bottom = 50. | 2−0.6√3 m ≈ 0.961 m | P1 H. Continue beyond s ≈ 1.039 m. Never measure x from figure. |
| 189673 | x = 4(1−7.5√3/20), N_bottom = 20. | 4−1.5√3 m ≈ 1.402 m | P2 H. Site’s 1.4 m is approximate. Check 0 < x < L. |
| 97075 | B reacts left and up. C right and up, Cₓ = 0.3, Cᵧ = √(0.5²−0.3²) = 0.4. mg = 0.6+0.4. | 1 N | P1 H. Choose normal side from rim contact. Find force, not mass. |
| 20560 | mg = 1, Cᵧ = 1−0.6 = 0.4. Magnitude of Bₓ = Cₓ = √(0.5²−0.4²). | 0.3 N | P1 H. Reverse sign for force on vessel. Angle and length unnecessary. |
| 14416 | AB = 1.75/cos 45°. Nᵦ AB = 700·1.25 sin 45°. | 250 N | P1 H. B is a smooth edge below beam, reaction up and left normal to beam. AB ≈ 2.475 m < 2.5 m. |
| 14414 | Same moments give Nᵦ = 250. Horizontally T = Nᵦ cos 45° right. | 125√2 N ≈ 176.78 N | P1 H. Horizontal rope attached at A. Offset would require including its moment. |
| 14415 | N_floor = 700−250 sin 45°, up. | (700−125√2) N ≈ 523.22 N | P1 H. Check N_floor > 0. Only the vertical component reduces floor load. |
| r9099 | N L cos 60° = 200·(L/2) sin 60°. Friction equals N toward wall, floor normal 200. | 100√3 N ≈ 173.21 N | P1 H. Rest possible for μₛ ≥ √3/2. Reshu EGE gives 173 N. No precision specified. |
| r9130 | N = 100 tan 30°, floor normal 200, friction N toward wall. | 100/√3 N ≈ 58 N rounded to integer | P2 H. Require μₛ ≥ 1/(2√3). Round only at end. |

**Additional checks.** For the jar, normal direction (0.6, 0.8) implies unit BA (−0.8, 0.6). Moments about B give 0.5·BC = 1·0.8·BA/2, so BC/BA = 0.8. Feasible, though diagram slope is schematic. For the ledge, take moments at B where horizontal projection of AB equals height H. Thus N_floor H = TH + 700(H−1.25/√2). With N_floor + T = 700 this gives the same T. For the ladder, moments at top give (200−100)L sin α = F_friction L cos α. Wall reaction points away from wall. Roughness alone cannot ensure rest. Given rest, calculating N needs no μ.

## Scope

All 30 cards use current data. A numerical result under assumptions cannot guarantee unambiguous wording. For #22 require a model, physical laws, calculations and an answer with units (fractions dimensionless). This adds a teaching requirement for older short problems. See [methodology](METHODOLOGY.md) for exclusions and node suitability.
