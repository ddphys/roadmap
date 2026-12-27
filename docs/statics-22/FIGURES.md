# Statics 22 figure review

[Summary](SUMMARY.md) · [Calculations](PHYSICS.md) · [Provenance](SOURCES.md) · [Nodes](METHODOLOGY.md)

## Repository contents

I checked all 30 uses in Chromium at 1366×850 and 375×850 CSS pixels. I opened the catalog, map, legend and register, tested both modes and ID search, scrolled through every problem panel, checked loading and screenshots, and compared renderings with available external images and PDF pages. SVG coordinates corroborated the observations. Screen sizes were emulated. No physical phone was tested.

The [map folder](../../maps/22/fig/) has 19 files with 18 distinct SHA-256 values. Two board files are identical. Eight unscaled diagrams serve 19 school bank cards. Five individual diagrams were added where bank records indicated no figure. Six Reshu EGE redraws include one graph based on a solution. These last two groups total **11**, but the README claim of 11 originals remains unverified. Here “original” means the image in the cited publication. Its form in the missing or inaccessible school export is unknown.

Grade reflects the most serious issue. **C** changes calculation or inputs, **R** risks misreading, **M** gives a hint or removes a learning step, **O** concerns presentation. P0 before class, P1 during editing, P2 when feasible. H and M after priority mean high and medium confidence. SVG links point to unchanged live files.

## Support and hinge

| ID | File | Grade | Observation and proposed change |
|---|---|---|---|
| 14420 | [14420.svg](../../maps/22/fig/14420.svg) | M · P1 H | 1 kg left, 3 right, support nearer 3. No origin at heavier load. Question mark at preselected support, dimension l longer than suspension span. Let students choose side and support. Reveal after attempt. Align strings with ends. |
| 14421 | [14421.svg](../../maps/22/fig/14421.svg) | R · P1 H | 25 cm from left suspension to support, unknown on right. Inset strings and smaller unknown hint at answer. Align with ends and draw equal-sized loads. |
| 14423 | [14423.svg](../../maps/22/fig/14423.svg) | M · P1 H | Support preselected on left. Rod mass labeled without revealing its center. Hide support initially and specify uniformity in text. |
| 14422 | [14422.svg](../../maps/22/fig/14422.svg) | R · P1 H | Dimension from m₁ conceptually correct but strings inset. Measured right arm differs from l−25 cm. Anchor strings at limits of l and separate dimension from load bottom. |
| 14419 | [14419.svg](../../maps/22/fig/14419.svg) | C · P0 H | One horizontal balance with 40 and 10 N simultaneously would require arms 1:4. Drawing shows about 1:2. These are separate weighings. Show two frames with same pivot, swapped body and one known weight each. |
| 150010 | [three-loads.svg](../../maps/22/fig/three-loads.svg) | R · P1 H | Correct order m₁, support, m₂, midpoint, m₃. Fraction to m₂ about 82/224. Missing l₁ and l₂, pivot side suggested, triangle barely touches beam. Mark 36 cm and unknown x from m₁. Connect support precisely or hide until solution. |
| 34599 | [hinge.svg](../../maps/22/fig/hinge.svg) | O · P2 H | Sample 2022 p. 16 also hinges at left end and lifts at right. Restore missing L and m labels without drawing the weight vector. |
| 93792 | [hinge.svg](../../maps/22/fig/hinge.svg) | O · P2 H | Suspension left of midpoint as in 2019 paper 9. Use b/L from text without measuring diagram. Restore L. |
| 14417 | [hinge.svg](../../maps/22/fig/hinge.svg) | R · P1 H | Force positions match sample 2013 p. 13. Text leaves b and M undefined. Label 1 m distance and 400 N at end. |
| 94030 | [hinge.svg](../../maps/22/fig/hinge.svg) | R · P1 H | Figure supplies direction and application point of F missing from text, as in 2019 paper 10. Label L across entire rod to distinguish from b. |
| 169712 | [hinge.svg](../../maps/22/fig/hinge.svg) | M · P2 M | Inverse problem asks for b. Suspension at 31% versus calculated 40% remains left of center. Acceptable unscaled, add L. EGKR original unidentified. |
| 64973 | [hinge.svg](../../maps/22/fig/hinge.svg) | C · P0 H | Map pivot left, F up. [Paper 5 #28 illustration](https://self-edu.ru/htm/2021/ege2021_phis_30/files/5_28.files/image001.jpg) shows load at left end, support b to its right, F down at right end. This changes 4 m to 8 m. Create separate diagram. Never flip shared SVG for other five. |
| 86311 | [winch.svg](../../maps/22/fig/winch.svg) | M · P1 H | [Paper 29 #24](https://self-edu.ru/htm/ege2017_phis_30/files/29_24.files/image002.jpg) uses perspective. Map end view puts string left, handle right, F down. Moments oppose but perspective reading is lost. Name view, draw radius to tangent point and align notation. |

## Edge, box, jar and ledge

| ID | File | Grade | Observation and proposed change |
|---|---|---|---|
| 102953 | [ruler.svg](../../maps/22/fig/ruler.svg) | R · P1 H | FIPI example 19 labels l and l/4 with a small point load. Map x shows total overhang, square center shifted left. Show first trial and point load over end. |
| 27741 | [ruler.svg](../../maps/22/fig/ruler.svg) | R · P1 H | x reads as total overhang but question asks for increment. #25401 puts force diagrams in solution. Label x₁ and x₂ on separate positions or give only one initial dimension for students to draw. |
| 64701 | [ruler.svg](../../maps/22/fig/ruler.svg) | R · P1 H | One x fails to distinguish L/4 and L/3. Mass unknown. As in #51042, show only first trial with L/4 and ask students to draw second. |
| 81710 | [box60.svg](../../maps/22/fig/box60.svg) | O · P2 H | Top left, bottom corner right, suspension one third from top, ball free. arctan(194/112) ≈ 60° to vertical. Mark 2 m along rod from right end. 100ballny ID 110438 looks close to 45° with mg and N arrows. Map angle more accurate. Archived 2009 problem uses another angle. |
| 171251 | [box30.svg](../../maps/22/fig/box30.svg) | R · P1 H | arctan(66/114) ≈ 30°. Suspension 40% from top, sought fraction about 48%. Mark x along rod from top without numerical hint. |
| 189673 | [box30.svg](../../maps/22/fig/box30.svg) | R · P1 H | Required fraction about 35%. Drawn 40% is illustrative. [#51276](https://phys-ege.sdamgia.ru/get_file?id=279931) includes N and mg with angle near 45°. Keep map geometry, mark right wall, x and origin. |
| 97075 | [jar.svg](../../maps/22/fig/jar.svg) | R · P1 H | A upper left, C at rim, B in right corner as in 2017 paper 16. C merges with rod. BA requires 36.87° to horizontal, SVG about 31°. Use 4:3 and BC/BA = 0.8. |
| 20560 | [jar.svg](../../maps/22/fig/jar.svg) | R · P1 H | Same geometry acceptable, contacts match 2010 paper 103 В3. Use leader for C and leave components to student. |
| 14414 | [ledge.svg](../../maps/22/fig/ledge.svg) | R · P1 H | AC at y=140, center A near y=145, so tension line passes above A if read literally. Align them, distinguish string from floor by color or dashes and show angle from vertical. |
| 14415 | [ledge.svg](../../maps/22/fig/ledge.svg) | R · P1 H | Floor reaction should act at A. Circle resembles hinge. Remove fixing symbol, label smooth floor and height BC. |
| 14416 | [ledge.svg](../../maps/22/fig/ledge.svg) | R · P1 H | Correct 45° slope. Ledge touches beam side near end, about 2.5 cm beyond B. Magnify detail to separate edge and end. Avoid suggesting end contact with a vertical wall. |

## Six Reshu EGE comparisons

Links open the inspected site images. Placement relative to the solution start established which belonged to the statement. This documents the site version only. Exam sheet appearance remains unproven.

| ID | File | Grade | Observation and proposed change |
|---|---|---|---|
| r3306 | [r3306.svg](../../maps/22/fig/r3306.svg) | M · P1 H | [Statement](https://phys-ege.sdamgia.ru/get_file?id=94217) shows handle horizontally left, F unspecified. Map’s rightward tilt and nearly perpendicular F solve the minimization. Keep drum, tangent string, R and l. Hide F until discussion. |
| r3418 | [r3418.svg](../../maps/22/fig/r3418.svg) | C · P0 H | Statement has [beam with stop](https://phys-ege.sdamgia.ru/get_file?id=163637) and [graph](https://phys-ege.sdamgia.ru/get_file?id=94192) with α in radians, zero force at π/2, grid and 100 N divisions. Map shows only F(h), lacks geometry and reveals 400 N in caption. Restore both parts and let students read F₀. Relabeling axis alone is insufficient. |
| r9099 | [r9099.svg](../../maps/22/fig/r9099.svg) | M · P2 H | [Force arrows](https://phys-ege.sdamgia.ru/get_file?id=163646) only in solution. Map gives correct 60° from vertical, rise 90 over run 156. Show after independent angle choice and close gap between rod and wall. |
| r9130 | [r9130.svg](../../maps/22/fig/r9130.svg) | O · P2 H | [Figure](https://phys-ege.sdamgia.ru/get_file?id=163647) also only in solution. Correct 30°, rise 156 over run 90. Degree symbol touches blue line on phone. Move label down. |
| r37904 | [r37904.svg](../../maps/22/fig/r37904.svg) | R · P1 H | [Statement](https://phys-ege.sdamgia.ru/get_file?id=171838) shows L and L/4, load center above end. Map fraction correct but square center inside board. Mark application point above end. |
| r51041 | [r51041.svg](../../maps/22/fig/r51041.svg) | R · P1 H | [Statement](https://phys-ege.sdamgia.ru/get_file?id=277886) shows same first overhang, weight edge aligned with end. Shared r37904 image valid only for first position. Specify point model. Figure cannot establish 250 g as limiting. |

## Readability

At 375 px, open cards allow about 312 px for the figure. For 380 px diagrams, size 15 text becomes about 12.3 px with smaller subscripts. At 1366 px, eight diagrams sharing a viewBox take about 452×240 px. Others retain 300–380 px width. Practice thumbnails on the graph are 80×36 before zoom. Use zoom for phone navigation and inspect dimensions and labels in the open panel. **P2 H** add zoom and informative descriptions, especially for numerical graphs. Current alt repeats the code and r3418 caption reveals the key value.

**P1 M** reveal the five added diagrams 14419–14423 and both ladders separately after an attempt to preserve independent drawing. Missing figures for five school problems are known only from figNote. Ladder omissions were verified directly. For 150010 and 14414–14416, no external originals were found. Compatibility with statements was checked. All changes remain proposals.
