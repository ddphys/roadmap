# Statics 22 learning route audit

[Summary](SUMMARY.md) · [Sources](SOURCES.md) · [Solutions](PHYSICS.md) · [Figures](FIGURES.md)

## Exam scope

The [2026 FIPI mechanics navigator](https://doc.fipi.ru/navigator-podgotovki/navigator-ege/2026/fi-1-mehanika.pdf#page=7) p. 7 lists statics for position 22. The [2027 specification](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2027/fi_11_2027.zip) table 1 and appendix also allow molecular physics and thermodynamics. This is a two-point advanced calculation with an explicit model. This review covers rigid-body statics excluding hydrostatics. Section 1.3 of the syllabus covers force moments and equilibrium in inertial frames. Listing a topic cannot guarantee it on any given paper.

**P1 H.** Ask students to identify the body and interactions, choose an axis, write sufficient equations, show rearrangements and give an answer with units or a fraction. A force diagram helps check understanding. Do not automatically import #26’s justification criterion. Follow older short skill drills with a full written problem. Distinguish 2013 А22 from today’s position.

P0 before assignment, P1 during editing, P2 scheduled. H and M mean high and medium confidence. Suitability assumes corrections to [statements](PHYSICS.md).

## All nodes and practice

| Main | Practice | Role and transfer check | Recommendation |
|---|---|---|---|
| 14420 | 14421 | Step 1. Two force moments. Main asks for pivot, inverse for mass. Useful opening contrast. Fixed pivot is easier. | P1 H. Ask which load defines x. Node formula measures from m₁, question from heavier m₂. Start with 14421 if arms cause confusion. |
| 14423 | 14422, 150010 | Step 2. Weight at midpoint and moment signs. 14422 tests inverse reasoning. In 150010 the intermediate load’s side of support is initially unknown. | P1 H. Keep main role. Remove “midspan” in 150010 because the point is at 36%. Teach pivot-side check. |
| 14419 | — | Later. Two equilibria, swapping and eliminating arm ratio go beyond reading scales. | P0 H. Only after correcting balance. Keep as algebra extension. No basis for claims about all EGE history. |
| 34599 | 93792, 14417 | Step 3. Eliminate hinge reaction, force at end. Main is a full FIPI example. 93792 changes numbers, 14417 changes unknown and uses rest. | P1 H. Keep 93792 for independent checking and 14417 to introduce inverse problems. Compare equilibrium and quasistatics. |
| 86311 | r3306 | Step 4. Shaft moments. Main gives perpendicular force. r3306 requires optimizing arm and distinguishing rotation from counteraction. | P1 H. Main suitable. Ask about maximum moment for fixed force before winch. Plan shows rod and shaft in one plane, losing perspective practice. |
| 94030 | 169712, 64973 | Step 5. L appears twice in main, b once in 169712, whose data recover 34599. In 64973 interior hinge changes weight arm and moment sign. | P0 H. Keep main. Use 169712 to check previous solution. After correction, assign 64973 separately to test transfer to changed pivot. |
| r3418 | — | Extension. Only graph. Select state and extract value without needing entire function. | P0 H. Restore stop and graph, remove 400 N hint. Ask why initial point was chosen. |
| 102953 | 27741, r51041 | Step 6. Tipping threshold and two trials. FIPI analysis confirms main. 27741 asks for difference, r51041 for fraction and recognition of missing data. | P0 H. Compare overhang, increment and fraction in one table. Until clarified use r51041 only as counterexample on data sufficiency. |
| 64701 | r37904 | Step 7. Limiting mass for a given fraction. Same fractions and conversion factor in both. Length redundant. | P2 H. Use one for reinforcement and save other for delayed review with unit conversion. Separate step useful if inverse setup is difficult. |
| 81710 | 171251, 189673 | Step 8. Corner pivot eliminates two forces. Relating left and right walls requires summing components. Both practice problems invert setup and measure from top. | P1 H. Main suitable. Require all three reactions. Solve one inverse in class and save other for independent checking. Clarify before calling a resit a main session. |
| 97075 | 20560 | Step 9. Two components and reaction magnitude. No need for angle, pivot or moments. 20560 reverses component recovery order. | P1 H. Compare main with box. Remove angle requirement. Distinguish forces on vessel and rod. Explain how an edge differs from a flat wall. |
| 14414 | 14415, 14416 | Extension. Ledge gives inclined normal. Identical data throughout. Solving 14414 gives 14416. Only vertical component remains for 14415. | P1 H. For guided practice use 14416 → 14414 → 14415 as one worked example. For independent assessment give only one card before discussion. |
| r9099 | r9130 | Extension. Wall normal moment and friction through lower point. Angle and rounding differ. Both test increasing reaction as base moves away from wall. | P2 H. Predict reaction ratio before calculating. Ask whether friction suffices for rest to go beyond substitution. |

## Review of 12 edges

Arrows mean source before target. Required knowledge is essential to reproduce the proposed method. Equivalent preparation outside the map is possible.

| From | To | Current | Decision and rationale |
|---|---|---|---|
| 14420 | 14423 | required | P1 H. Keep. Add rod weight to two moments. |
| 14420 | 14419 | useful | P2 M. Require or pretest for beginners. Both equations need a two-arm lever. |
| 14420 | 86311 | required | P2 H. Keep. Radius becomes arm. Cover tangent first. |
| 14423 | 34599 | required | P1 H. Keep. Center of mass and zero reaction moment survive support change. |
| 34599 | 94030 | required | P1 H. Keep. Need general formula before isolating L. |
| 34599 | r3418 | useful | P2 H. Keep. Analogy holds for chosen pivot. Graph needs separate preparation. |
| 14423 | 102953 | required | P1 H. Keep. Introduce limiting position of resultant. |
| 102953 | 64701 | required | P2 M. May relax to useful after threshold mastery. Two forms of one formula need no fixed order. |
| 34599 | 81710 | required | P1 M. Keep for current route, add reaction components and geometry. Hinge alone insufficient. |
| 81710 | 97075 | useful | P1 H. Keep. Replace mandatory box prerequisite with vector resolution and edge contact. |
| 81710 | 14414 | required | P1 M. Keep in current sequence. Ledge additionally requires drawing inclined normal. |
| 81710 | r9099 | required | P2 M. Consider useful. Ladder can introduce inclined arms first since it needs no equality of two horizontal wall reactions. |

**P1 H.** Propose useful edge 97075 → 14414 for smooth-edge normal. Add perpendicular from pivot to line of action as prerequisite for 81710 and r9099. Specify quasistatics for 86311 and r3418 and graph axes for r3418. Introduce unilateral contact at step 6. Distinguish force components from separate forces at step 9.

**P2 M.** Dynamics prerequisites are textual. Candidates from [map 26](../../maps/26/data.js) are 125663 for string tension, 47412 for components and normal, 18307 for limits of rest. Individual skills suffice without completing full #26 problems first. No edges added to data.

## Coverage

All-problems mode covers both equilibrium conditions unevenly. A has 6 cards, B 9, C 5, D 10. Six use hinge and five cover two edge trials. Card count overstates skill diversity. Of 17 practice cards, direct algorithm repeats stand out in 93792, r37904, 171251/189673 and r9130. Others change question or assumptions or form parts of one solution.

[Catalog 275](https://phys-ege.sdamgia.ru/test?filter=all&category_id=275) had seven main problems marked 1.3.1 or 1.3.2. Six are represented in substance (3306, 3418, 9099, 25401 (27741), 26733 (34599), 51276 (189673)). Page 15 also lists [39935](https://phys-ege.sdamgia.ru/problem?id=39935) and analogue [39961](https://phys-ege.sdamgia.ru/problem?id=39961), StatGrad 16.10.2024 ФИ2410101 and ФИ2410102. Map data neither explains their absence nor establishes a duty to include them. Six of seven applies only to that catalog filter on the review date. It cannot estimate exam probability.

- **P1 H.** Decide whether to cover limiting friction. In 39935 at angle α to wall, N = T = mg tan α, F_friction = mg, hence μ tan α ≥ 1. This yields an interval versus the ladder’s single reaction. Verifiable #22 example from practice.
- **P2 M.** Consider diagnostic questions about unknown hinge reaction, inclined external force, two separated supports and loss of contact. Test initial skills orally on existing diagrams. [#25744](https://phys-ege.sdamgia.ru/problem?id=25744) illustrates a harder adjacent setup with no automatic case for inclusion in #22.
- **P2 M.** Check equilibrium of a string junction without nonzero moments and string force on axle. [ID 10981](https://100points.ru/bank/ege/physics/kim-22/) illustrates a related setup. Define the boundary with dynamics first. Avoid expanding solely to match another site’s heading.

## Exclusions

| ID | Reason and check | Recommendation |
|---|---|---|
| 201293 | Moments apply. With stationary pose and vertical reactions x from feet equals 1.60·50/70 ≈ 1.14 m. During a push-up, acceleration can affect scale reading. | P2 H. Retain exclusion by teacher decision and uncertain regime. Acknowledge relevance to statics. |
| 14392 | Prism pressure p = ρgh. Without assumed pine density no unique number. Pressure needs no moments. | P2 H. Keep outside this map given course aims. |
| 147699 | Equilibrium fits but string path and pulley attachment missing. With right attachment at 0.60 m moments give x = 0.50−0.10 F_right/F_left. Force ratio unknown without diagram. | P2 H. Keep excluded as practice. Establish geometry before reconsidering. |
