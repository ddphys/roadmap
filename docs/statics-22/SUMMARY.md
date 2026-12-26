# Statics 22 review

14 December 2026 · original snapshot `d190930` · [Map](../../maps/22/statics.html) · [Plan](../statics-22.md)

[Sources by ID](SOURCES.md) · [Teacher solutions](PHYSICS.md) · [Figures](FIGURES.md) · [Nodes and edges](METHODOLOGY.md) · [CSV](audit.csv) · [Check](verify.py)

**Teachers can use the map to plan lessons after selecting problems.** It progresses from two moments to self-weight, limiting equilibrium and angled contacts. Resolve four issues before assigning independent work. Classification still mixes exact matches, edited versions and retellings. Statements, figures, selection, edges, categories and interface remain unchanged.

## Check first

| ID | Impact on students | Pending approval |
|---|---|---|
| 64973 | Diagram gives 8 m. Note and 2021 reprint diagram give 4 m. Hinge position and force direction differ. | P0 H. Do not assign with one answer key. |
| r51041 | No tipping at 250 g does not establish a limiting load. Ruler masses 250 g and 500 g give 1/3 and 2/5 respectively. | P0 H. Explicitly assume the first trial is limiting or ask about insufficient data. |
| r3418 | Missing support diagram, F(h) replaces F(α), caption gives 400 N. Only the intended setup yields 80 kg. | P0 H. Use both original figures and specify gradual lifting. |
| 14419 | True weight survives swapping sides. Two trials with weights are needed but only one balance is shown. | P0 H. Clarify calibration and readings. Give two diagrams. |

H and M indicate high and medium confidence in the action. P0 before assignment, P1 next edit, P2 scheduled. No evidence of errors in a primary FIPI document. For r51041 the secondary site’s record is incomplete.

## Recount

| Metric | Data |
|---|---|
| Register | 33 distinct IDs, 30 included, 3 excluded |
| Origin | 27 school bank entries, 24 included. All 6 Reshu EGE entries included |
| Structure | 13 main, 17 practice, each assigned once. 9 core nodes, 3 extended, 1 deferred |
| Edges | 9 required, 3 useful |
| Current categories | 16 first, 14 second, 0 third. Excluded cat = 0 |
| Figures | 30 uses, 19 files, 18 distinct byte sequences. 8 shared or single-use files for 19 school cards, 5 more new diagrams and 6 site redraws |

The [README](../../README.md) and plan report 11 original and 19 reconstructed figures. **All 30** data entries describe construction or redrawing. The repository cannot establish the origin of the 11 originals or seven repeats in the export. The only source PDF covers dynamics. Built-in noSrc = 13 matches included problems without labels. Of 14 with empty src, 14417 has a recovered label. Six r-IDs have an “Open original” link. Links nested in school problem labels do not become panel links.

**Chromium observations.** The catalog opens the graph directly. At 1366×850 and 375×850 the review covered both modes, legend, register, search, edge navigation, all 30 cards, theme and return to catalog. Register shows 33 rows. “Confirmed” dims six nodes including steps 1 and 2. Clicking 14420 still shows its category 2 main problem while hiding practice 14421. Searching 9130 switches to expanded sources. This falls short of strict filtering. The legend flags provisional labels but the toggle omits that caveat.

## Evidence and proposed classification

- **Three** of 30 match FIPI documents directly in content. 34599 (sample 2022 #25), 14417 (sample 2013 A22, choices removed), 102953 (2021 recommendations, example 19).
- **Two** appear in complete numbered archival exam copies. 14417 (2012, including paper 104 A22) and 20560 (2010, including paper 103 B3). Overlap at 14417 gives **four distinct IDs**. Label both exam attributions as archival copies. Statements cannot establish the edition used by the school.
- **Five** more correspond to Demidova reprints, from matches to adaptations. 64973, 93792, 94030, 86311, 97075. Already counted 20560 under archives. Reprints carry different evidentiary weight from official material.
- All six r-IDs were checked on the site. Four lack exam references. Dated collections for r37904 and r51041 lack confirmed paper numbers. HTTP 503 left **0** direct open bank codes verified. EGKR 21.12.2023 text unavailable. Lack of confirmation cannot rule out exam use.
- Overlapping status counts for 1–7 among the 30 are **4, 6, 13, 7, 15, 13, 0**. Editorial differences or a missing paper number alone cannot disprove a date.

**P1 M.** For strict mode retain 34599, 102953, 20560 and promote 14417. Temporarily move thirteen to 2 pending approval (64973, 94030, 169712, 27741, 93792, 64701, 86311, 97075, 81710, 171251, 189673, r37904, r51041). Result **4 + 26**. Restricting publication to FIPI domains leaves three. The owner must decide whether reprints suffice independently, especially for adapted figures and questions.

Under current logic, 4 + 26 highlights only 34599, 102953 and 97075, the last through practice 20560. Evidence strength alone cannot dictate teaching order. Retain exclusions 201293, 14392 and 147699 for the distinct reasons in the methodology.

## Ten priorities

| # | Action | Reason | Rating |
|---|---|---|---|
| 1 | Give 64973 its own diagram and choose a length convention | Moving the pivot doubles the result | P0 H |
| 2 | Clarify first trial limit in r51041 | Two physically valid answers | P0 H |
| 3 | Restore angle with units, beam and scale in r3418 | Given data changed and graph reading revealed | P0 H |
| 4 | Separate weighings in 14419 | Diagram shows another system | P0 H |
| 5 | Separate source, verification level and lesson readiness | Filter admits category 2 main problems while strict selection loses route start | P1 H |
| 6 | Specify uniformity, end suspensions and single support in A, point load in C | Otherwise center of mass or lever arms unknown | P1 H |
| 7 | Clarify origins in ruler, box30 and three-loads and contacts in ledge and jar | Total overhang, increment and distance from opposite end differ | P1 H |
| 8 | Remove optimal arrow in r3306 and show aids after an attempt | Direction choice and drawing are part of the solution | P1 H |
| 9 | Add edge normal, components and rest condition to route guidance | 97075 helps with 14414. Jar needs no angle calculation | P1 H |
| 10 | Agree on scope and role of repeats | 39935 and 39961 test limiting friction. Three ledge problems share a system | P1 M |

## Questions for the teacher

1. For 64973, use the collection’s interior support or retain the end hinge as an original problem with a different key?
2. Clarify r51041 for a standard calculation or keep it as an insufficient-data example? May we edit 14419 and r3418 as diagrammed?
3. Which evidence qualifies for category 1 (FIPI publication, complete archived paper, reprint with collection paper number)? How should adaptations be labeled?
4. Should basic steps 1–2 stay accessible in strict mode? Should the map later cover limiting friction?

## Repeat the check

Run `python3 docs/statics-22/verify.py` from the repository root. Only the standard library is required. It checks membership, IDs and roles, rows in all four reports, edge order, SVGs, substitutions and CSV units. The data.js checksum ties results to this snapshot. Visual and source checks were separate and remain necessary.

The UTF-8 CSV uses commas and decimal points. `source_status` joins status numbers with plus signs. `source_priority` and `confidence` rate the source recommendation. See the figures report for `figure_grade`. `answer_si` gives the SI check value under `model`, using unit 1 for fractions. `alternative_si` holds the second calculation for 64973 and counterexample for r51041. Exclusions lack teaching nodes, required answers and illustrations. Join sources, full caveats and calculations by `id`.
