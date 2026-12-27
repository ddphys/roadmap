# Dynamics 26 source audit

14 December 2026 · [119 cards](register.md) · [JSON](audit.json) · [Method, documents and checks](method.md) · [Plan](../dynamics-26.md)

**22 problems match official publications in their physics.** FIPI published 11. Olympiads and MSU account for 11. The 35 confirmed locations in 27 official documents represent 33 distinct problem-document pairs. Problems and solutions, repeats across years and grades of one olympiad may be related. The register compares 290 locations at 133 URLs, including rejected analogues. Including reprints, 72 IDs match in data and main question, even where original labels contain errors.

**No primary exam paper establishes the exact EGE day for any problem.** Third-party archives give years and numbers for some. Missing originals limit label precision without ruling out exam use. FIPI bank card requests returned HTTP 503. Two required print editions could not be checked in full.

## Comparison with the map

The [plan](../dynamics-26.md) correctly reports 85 of 119 IDs included across eight branches, with 43 main and 42 practice problems. Of 59 links, 47 are required and 12 useful. Categories 1 and 2 contain 32 and 53 problems. The 34 exclusions comprise 15 olympiad, 18 entrance and one statics problem. The old PDF has 35 cards because #25392 returned to #136822 practice. Of 40 entries with `found`, 31 have a blank source line and nine already have attribution. This explains `foundSrc`. The plan correctly lists six unlabeled included problems for the original snapshot.

The [interface](../../maps/26/map.js) uses the bank’s broader category 1. Its toggle dims nodes by main problem. In 12 nodes, 20 category 2 practice problems accompany category 1 main problems. Category 1 contains 18 main and 14 practice problems. Proposed changes could reverse the mismatch, as with #34611 under #98138. Future filters must use each practice ID.

| Finding | Cat. 1 | Cat. 2 | Excluded | Total |
| --- | ---: | ---: | ---: | ---: |
| 1. Exact physical match in official publication | 11 | 1 | 10 | 22 |
| 2. Numerical variant | 4 | 10 | 0 | 14 |
| 3. Close prototype | 5 | 18 | 3 | 26 |
| 4. Model only | 0 | 3 | 0 | 3 |
| 5. Secondary publication | 12 | 15 | 20 | 47 |
| 6. Source not found | 0 | 4 | 1 | 5 |
| 7. Verifiable attribution error | 0 | 2 | 0 | 2 |
| **Total** | **32** | **53** | **34** | **119** |

## Category 1

Matches preserve the physical problem with the editorial differences noted on each card. Follow IDs for direct sources, numbers and pages.

| Basis for retention | ID | Confirmed evidence |
| --- | --- | --- |
| Samples | [34611](register.md#id-34611), [30738](register.md#id-30738), [136822](register.md#id-136822) | Respectively 2022 #30, 2024–2025 #26 and 2026 #26. The last also matches 2024 recommendations example 14. |
| Open papers | [166516](register.md#id-166516), [112655](register.md#id-112655), [183342](register.md#id-183342) | Respectively 2022 #30, 2024 #26 and 2026 #26. The last recurs in sample 2027. |
| Teacher recommendations | [160060](register.md#id-160060), [38781](register.md#id-38781), [198826](register.md#id-198826), [185872](register.md#id-185872) | 2022 examples 23 and 28, 2026 examples 22 and 26. #38781 also appears in 2023–2026 commission materials. |
| Subject commission | [27107](register.md#id-27107) | 2022 materials, #30, p. 93. |
| EGKR, provisional | [158974](register.md#id-158974), [158831](register.md#id-158831) | Papers 951 and 952, #26, p. 7. Complete copies marked FIPI 2025, dated 18.12 by OnlyEGE. |

**Proposed criterion.** Accept matches in official FIPI exam or teaching documents. For EGKR practice content, also accept complete numbered copies with publication details and dates, identifying the secondary host. An actual exam date additionally requires evidence that the specific set was used. If only organizer publications qualify, move both EGKR problems to 2 for 11 / 74 / 34 and 23 moves. To retain the historical bank-label meaning, keep current categories and store audit findings separately.

## All proposed changes

**21 proposals** under this criterion. Move 19 from 1 to 2, one from 2 to 3 and one from 3 to 2 for 13 / 72 / 34. Replace #47218 with #84096 to retain 85 included problems. Live map and labels unchanged.

| Problem | Move | Strongest counterargument | Recheck |
| --- | --- | --- | --- |
| [47412](register.md#id-47412) | 1 → 2 | Same statement dated 2011 (01-2) and reserve 2016 (2). | No link to main 2012. Check reuse. |
| [166019](register.md#id-166019) | 1 → 2 | Same acceleration setup when angle changes. | Both angles and μ differ. Need 60→45°. |
| [186552](register.md#id-186552) | 1 → 2 | Reserve 2026 has close card #51053. | It asks for length. Map asks for the coefficient of friction with different masses and time. |
| [177351](register.md#id-177351) | 1 → 2 | EGKR 952 matches limiting regime and question. | 48 N versus 25 N, masses and the coefficient of friction at the table differ. Need FIPI ID. |
| [159048](register.md#id-159048) | 1 → 2 | 951 also asks for limiting force. | Force acts on another body. Check remaining EGKR papers. |
| [18315](register.md#id-18315) | 1 → 2 | Archive 010 and Д29 match early problem. | Number and date agree. Authenticated set 010 missing. |
| [78750](register.md#id-78750) | 1 → 2 | #29066 lists three exams including paper 1 in 2022. | Siberia 2026 links back to same bank. Sample asks for F. |
| [125661](register.md#id-125661) | 1 → 2 | #38485 matches data and question and gives 04.06.2024. | Need paper number. Commission asks a different question. |
| [113723](register.md#id-113723) | 1 → 2 | Commission matches length and coefficient of friction. | Masses differ tenfold. Find time instead of force. |
| [199834](register.md#id-199834) | 1 → 2 | Sample 2026 and FIPI example 14 support setup. | Board mass given there, unknown here. Bank ID missing. |
| [18311](register.md#id-18311) | 1 → 2 | Д29 cites 2016 paper 1 with same two trials. | 450 versus 1800 g. Need Demidova 2019 page. |
| [98138](register.md#id-98138) | 1 → 2 | Sample 2022 matches practice #34611. | Main problem asks for M. Check Demidova for that question. |
| [177763](register.md#id-177763) | 1 → 2 | Two early publications with Δl=2 cm. | Need paper number or bank ID. Open 2026 asks for k. |
| [179615](register.md#id-179615) | 1 → 2 | Matches same publications and #177763. | Converting grams to kilograms adds no evidence. |
| [125663](register.md#id-125663) | 1 → 2 | #38595 repeats even the block wording slip. | Date and regions lack paper number. |
| [18307](register.md#id-18307) | 1 → 2 | Д29 repeat and 2026 resit label. | Links to Shkolkovo. Different unknown in 2020 collection. |
| [160101](register.md#id-160101) | 1 → 2 | Paper 114 and 2020 collection ask for minimum. | Verify original 114 or bank ID. Sample asks for maximum. |
| [25394](register.md#id-25394) | 1 → 2 | Two dates, paper 2 in 2022 and 2024 reprints. | FIPI uses 100 versus 20 N/m or inverse question. Need original. |
| [47411](register.md#id-47411) | 1 → 2 | Reprint 805 matches rest regime exactly. | Check 2018 set. Open 2024 involves sliding. |
| [47218](register.md#id-47218) | 2 → 3 | Important technique, precedent #25392. | Original Kurchatov final. Retain only by teacher decision. |
| [84096](register.md#id-84096) | 3 → 2 | Possible MIPT 1995 adaptation. | Symbolic prototype weaker than full ФИ24101 match. Restore only in broader set. |

## Six previously unattributed problems

| ID | Evidence | Decision for discussion |
| --- | --- | --- |
| [47218](register.md#id-47218) | Kurchatov final 2014, grade 9, #3, p. 5. Both string attachments and question about lowest load match. | 2 → 3 under general selection. Separate terminal node reached from #19940 and #19942. |
| [60888](register.md#id-60888) | Reshu EGE #32308 matches diagram, 2 and 4 kg and justification. Gives 30.03.2023. That year’s open #30 concerns a dumbbell. | 2 pending early paper number and scan. |
| [37589](register.md#id-37589) | Ascent to rest at μ=0.6. Analogue requires return. | 2, unknown source. |
| [87048](register.md#id-87048) | Find the coefficient of friction μ at 6 m/s². StatGrad asks for speed. | 2, unknown source. |
| [19941](register.md#id-19941) | #9010 matches masses but changes which bodies hang and which rest on table. | 2, unknown source. |
| [53846](register.md#id-53846) | 16 N upward on axle A. Analogue applies downward force to lower pulley in another setup. | 2, unknown source. |

## Errors and disputed labels

Two verifiable errors concern links and labels. For [19907](register.md#id-19907), #10962 asks for acceleration of m₃ and #11003 for m₁. Yandex T3838 lacks independent confirmation. For [78747](register.md#id-78747), the label says sverh-zadacha but the link opens problem #37 on another site. Neither finding establishes a false claim of EGE use.

For [136136](register.md#id-136136), speed reaches zero at 4 s on the map and in the secondary “sample”. The MathUs graph marked “MIPT 1992” has a minimum at 3 s. The interface’s first-appearance claim for 1992 needs the original. Filename 2002d.jpg cannot establish sample status. Check both years.

### Unconfirmed exam attributions

All 21 IDs labeled `exam` appear below. Related problems and additional search dates follow separately. One statement may have several dates.

| Map dates | ID | Limits on precise labeling |
| --- | --- | --- |
| 2011 and main 2012 | [47412](register.md#id-47412), [166019](register.md#id-166019) | Archive 01-2 and reserve 2016. Second problem changes numbers. |
| Early 2015, main 2018 | [18315](register.md#id-18315), [47411](register.md#id-47411), [78749](register.md#id-78749) | Archive gives 010, 805 and 527. |
| 2020, 2022, 2024, early 2026 | [30738](register.md#id-30738), [34611](register.md#id-34611), [38781](register.md#id-38781) | Samples and teaching examples independently confirmed. ФИ24105 and ФИ24109 available as copies. General #30738 link cannot establish 2020. For #34611 also check 2011 #201 and 2016 #063. |
| Early 2022 and 2024 | [25394](register.md#id-25394), [112655](register.md#id-112655) | First cites paper 2. Second matches open paper but early account asks for another quantity. |
| Main 2024 | [125661](register.md#id-125661), [113723](register.md#id-113723), [125663](register.md#id-125663) | Two secondary matches. #113723 reverses the question. |
| Early 2026 | [177763](register.md#id-177763), [179615](register.md#id-179615), [183342](register.md#id-183342) | Two versions of one problem and a separately confirmed open paper. |
| Main 2026, reserve and resit | [78750](register.md#id-78750), [160060](register.md#id-160060), [185872](register.md#id-185872), [186552](register.md#id-186552), [18307](register.md#id-18307) | Some regional collections cite Shkolkovo. #78750 also has 2022 and 2024, #160060 and #18307 have 2020. Check each day. |

[168102](register.md#id-168102) and [168013](register.md#id-168013) explicitly identify variants. Never transfer prototype dates. For [18309](register.md#id-18309), [18308](register.md#id-18308), [168103](register.md#id-168103), [78747](register.md#id-78747), [78748](register.md#id-78748), [19909](register.md#id-19909) and [19906](register.md#id-19906), collection headings or “Part C” cannot establish a day. Also check copies ФИ24101 ([84096](register.md#id-84096)), paper 114 ([160101](register.md#id-160101)), early [60888](register.md#id-60888) and [85262](register.md#id-85262), and main [18310](register.md#id-18310). A secondary source supports StatGrad ФИ2510501 and ФИ2510502 for [178370](register.md#id-178370) and [178307](register.md#id-178307). These are practice sets.

## Promotion candidates

- With authenticated papers, the strongest 2 → 1 candidates are [78749](register.md#id-78749) (527), [60888](register.md#id-60888) (30.03.2023), [85262](register.md#id-85262) (02.04.2024) and [18310](register.md#id-18310) (04.06.2024). For the last, new #38597 is closer than old #25724. No unconditional promotions.
- If numerical changes qualify, check [18317](register.md#id-18317) against sample 2012 and [166022](register.md#id-166022) against open 2026 and sample 2027. Symbolic [143407](register.md#id-143407) generalizes 2021 example 35. [168126](register.md#id-168126) and [27107](register.md#id-27107) ask for different bodies’ accelerations despite identical data.

## Risk of mistaken exclusion

Of 34 exclusions, 10 have organizer or MSU originals, 20 secondary matches, three prototypes only and one no identified source. Assess provenance and teaching value separately.

- **First reinstatement candidate [84096](register.md#id-84096).** Copy ФИ24101 #26 p. 9 matches 0.1 kg, 5 N, 30°, the smooth wall on the right and the question about the force exerted by the wedge on the wall. MathUs gives symbolic MIPT wording. Printed p. 17 of the copy cannot establish exam use. Official open 2024 covers [112655](register.md#id-112655) instead.
- **Check grounds** for [86862](register.md#id-86862), [146325](register.md#id-146325), [146330](register.md#id-146330) and [168380](register.md#id-168380). Respectively numerical adaptation, unconfirmed 2007 entrance test, different rope section and inverse problem. Reconsider only after deciding how to treat derivatives.
- For [23085](register.md#id-23085) and [146323](register.md#id-146323), the 2018 collection covers 2011–2017. A later collection’s 2018 section yielded no match. Refine the year while retaining MSU entrance attribution. [47220](register.md#id-47220) has a dated 2015 problem and 2023 repeat.
- [19210](register.md#id-19210) and [28056](register.md#id-28056) belong to 2016/17, [53845](register.md#id-53845) to 2017/18 and [19212](register.md#id-19212) to 2018/19. Season end year alone is acceptable. Clarify grade for [52211](register.md#id-52211) and first-part use for [78751](register.md#id-78751). For [19910](register.md#id-19910), Д29 #4402 was found. Statics suffices for slow lifting.
- [25392](register.md#id-25392) already returned for teaching reasons. A Phystech reprint reproduces both parts. FIPI has a similar setup with a different question. Retention here is independent of #47218.

## Questions for the teacher

1. Keep category 1 as originally labeled or base it on verified publications? If verified, accept numbered EGKR copies and teaching examples?
2. Accept 19 demotions and the two moves across the inclusion boundary? Consider #47218’s teaching role and #84096’s return in particular.
3. Should numerical variants, inverse problems and independent olympiad adaptations count separately? May we correct two erroneous references and refine disputed dates?

## Open searches

First restore bank access using the [navigator](method.md) codes. Find printed pages in Demidova 2019 for [18311](register.md#id-18311), [98138](register.md#id-98138) and [34611](register.md#id-34611) and Strygin 2026 for [190829](register.md#id-190829), [190852](register.md#id-190852), [190855](register.md#id-190855), [190856](register.md#id-190856), [190820](register.md#id-190820) and [190826](register.md#id-190826). Then compare EGKR and exam-day sets using the tables above, request early samples and university entrance papers, and continue searching for four unknown statements and the 2007 entrance test. Each ID has a next check in the [register](register.md).
