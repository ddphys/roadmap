# Continuing the audit

[Results](README.md) · [Cards](register.md) · [Data](audit.json) · [Map plan](../dynamics-26.md)

## Unit of analysis

Snapshot of 14 December 2026 based on `d190930` on `main`. IDs are strings. Use each [task](../../maps/26/data.js)’s own labels and exclusion reason. Membership in `nodes[].id` or `nodes[].practice` determines role. Excluded tasks have no node. Current `category`, research `status` and proposed `recommended_category` are independent. Never propagate the representative task’s labels to its group.

`node` retains the map title. `original` preserves URL, source line, labels, additional finds, exclusion reason and flag from the map. Missing fields are `null`. Markdown shows identical labels once. For excluded problems and 25392, `local_pdf_page` points into the [original PDF](../../sources/excluded-original.pdf). The review covered all 13 statements missing from JS. Locate each by printed ID, since a page can hold two problems, as on p. 22.

Each `evidence` item pairs a problem with one publication location. Record URL, year or season, paper or group, number, one-based PDF page and relationship. Printed pagination may differ on spreads. Use the sample PDF inside sample ZIPs. For Reshu EGE, the number is the card ID, the title includes the type and `as_reported` preserves available date claims. Topic and publication years can differ. `official` identifies the publisher at that URL. It cannot validate every problem label. A `control` tests a competing hypothesis. If no exact match emerges, retain rejected examples and explain the false positives.

## Search and comparison

1. Separate statement, question and diagram. Record masses, angles, coefficients, regime boundary, motion direction, body receiving the force and string attachments. Copy paper identifiers exactly, including their alphabet. Name the unknown and its unit or state that it is dimensionless. Axle acceleration, tension and suspended load acceleration are different unknowns.
2. Gather documents by year. Check С2, positions 28–30, #26 and recommendations regardless of example number. Inspect both alternatives in samples. Check Type 26 separately from archives including Д29 and Д30. Д29 alone establishes an archival prototype.
3. Extract PDF pages with PyMuPDF and HTML with BeautifulSoup. Include formula image alt text. Lowercase, normalize Russian letters (including yo/e and short i) and strip soft hyphens. Build sets of consecutive word triples using `[а-я]{3,}`. For initial ranking, trim standard endings asking which laws apply, requesting a drawing or requiring justification. Require at least three shared triples and at least 16% of statement triples for candidate retrieval only.
4. Also search distinctive phrases, equivalent units, answers and setups. Read adjacent problems and papers. Use Russian OCR for scans and inspect the page image. Compare signs, subscripts, graphs and diagrams visually. Search hits alone prove nothing. For example, 1, 2 and 3 kg falsely connect #19941 to #9010.
5. Challenge each hypothesis by varying the unknown, year and diagram orientation. Read the original link and direct card. Record earlier evidence without claiming first use. Check a control statement from that year’s official paper without generalizing to other sets.

## Ratings

1. **Exact physical match in an official source.** Same setup, data, diagram and main calculation. Record introductory theory, unit conversions, justifications, edits and obvious typos separately. In #160060 the diagram puts the weight on a block while the map says “on one of the pulleys”. #198826 shortens presentation requirements.
2. **Numerical variant.** Same relationships, regime and unknown. Mirrored axes allowed. With an exact secondary match but only a numerical FIPI analogue, status 2 marks the limit of official support, as in #25394.
3. **Close prototype.** Different unknown, regime or force application, or numerical formulation replacing a symbolic one.
4. **Model only.** Only the mechanism matches for three learning problems with existing labels.
5. **Secondary source match.** The publication includes the setup or selected part. Earlier provenance remains open, even for reprints with publication details.
6. **Source not found.** Targeted searches for four unlabeled cards and one unconfirmed exclusion failed. Retain rejected model analogues. Unlike 4, the focus is the missing original.
7. **Attribution error.** A specific verifiable link or label error takes priority. Other parts of the original line may still hold.

Confidence applies to provenance or the stated error. High means primary verification or an error directly visible at the link. Medium means comparable text with uncertain version or provenance. Low means no sufficiently close text. An incomplete archive, another question in one paper or an inaccessible page cannot rule out exam use.

Separate publication type from evidence of exam use. The latter needs a year, specific paper with matching statement and reliable evidence of its use. A reported date, reconstruction number, undated open paper, sample, teaching example, EGKR, StatGrad or collection alone cannot establish this. Claims of first use require further historical research.

## Search limits and repeat access

- All 119 original Shkolkovo card URLs returned HTTP 503. Statements were checked against the map snapshot and original PDF. All 13 distinct `labels` URLs returned HTTP 200. A collection can load despite an incorrect label.
- The FIPI bank, old print path and card requests returned HTTP 503 without statements. The 2026 navigator p. 10 lists `587384 5D4738 AB3A90 DB33E7 8D9256 3ECDA4 24D9C3 338EF9 C594F9 4F0963` for #26. All ten were retried. When access returns, open physics project `BA1F39653304A5B041B656915DC36B38` on ege.fipi.ru. Check each code and save text, figure and access date. No code has been assigned yet.
- The review covered open papers and available FIPI documents below. Early, main, reserve and resit sessions were searched separately. No complete official archive covered all days and regions. Some dates have only reprints. Page search excluded 2007 DOC and 2008 RAR. The 2002 sample original remains unconfirmed.
- No complete verifiably paginated copy of the required Demidova 2019 edition or Strygin 2026 book was located. Abstracts and video pages did not count. Obtain title pages, publication details and paper pages. Check each version separately.
- [Reshu EGE 26](https://phys-ege.sdamgia.ru/test?theme=402&ttest=true), [Д29](https://phys-ege.sdamgia.ru/test?theme=305&ttest=true), [Д30](https://phys-ege.sdamgia.ru/test?theme=416&ttest=true), [Д28](https://phys-ege.sdamgia.ru/test?theme=271&ttest=true), [Д14](https://phys-ege.sdamgia.ru/test?theme=324&ttest=true) yielded 49, 81, 6, 52 and 8 cards respectively on reviewed pages. Additional searches used IDs and wording. A Shkolkovo collection label may lead back to the same bank. Do not count MathUs summaries and individual papers, organizer problems and solutions, repeated recommendations or mirrors as independent evidence.
- All evidence URLs returned HTTP 200 at collection time only. Compare changed files against the SHA-256 values below for extracted PDFs, including those in ZIPs. Text search covered 1,537 pages in 42 documents. Manual inspection covered candidates and disputed passages. Image-only scans, line breaks or paraphrases can hide matches.

## FIPI documents

| Series | Publication | Pages | PDF SHA-256 |
| --- | --- | ---: | --- |
| Sample | [2009](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2009/fiz.zip) | 24 | `7f1ac2e175080e99345d5ab802fe102c0c9ccf1923d17eb68ef394e025528353` |
| Sample | [2010](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2010/fi.zip) | 27 | `46f08cb997e09c73b0c43d57552b6d9e0d992f82a84ff1d9ac07ab5ed7350de6` |
| Sample | [2011](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2011/phys_11_11_10.zip) | 14 | `fadfacb5c351b06831f47e5adc42d68eebdbcce660a00100f0222d43e2054674` |
| Sample | [2012](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2012/phiEGE2012.zip) | 15 | `943b396226cf901c06c4b6c62bcfab07563a06881d5f6519bfbd5909e729407f` |
| Sample | [2013](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2013/fiz11.zip) | 15 | `1c37a7d833de11eca6098876c4b70b70f010c4fe618a9105d08e2b6cdf6432f7` |
| Sample | [2014](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2014/Fiz_ege14.zip) | 15 | `2d11d2843fe314c013cd139099ebd2bb46944b19300f7730c6c0432d3fb877a3` |
| Sample | [2015](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2015/fi_11_2015.zip) | 15 | `cfc15041c46908bd6cd8c9748afbe150f5c65e94c576ff466db9aedba059de08` |
| Sample | [2016](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2016/fi_11_2016.zip) | 17 | `1c48d7dbf36c9237f5500b652eda13f876b9107ea6020f85b8109d3f66d1eef9` |
| Sample | [2017](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2017/fi_ege_2017.zip) | 15 | `aa7f7a11c5b522c81a62432a0b17c69f4ad46f07d626eb41173c27b7552c1b29` |
| Sample | [2018](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2018/fi_ege_2018.zip) | 16 | `0e65f8718ab9cbeaafee7732e8e32384bda4161d3f821e34442b872e393b5a4c` |
| Sample | [2019](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2019/fi_ege_2019.zip) | 16 | `3f6ca95ad2aac76f052bcb37642624a18402dd6236371f84d93defc3eae88075` |
| Sample | [2020](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2020/fi_ege_2020.zip) | 18 | `2debd7008b5c93000a1d6b84502707daab39d136f75df1bb07edad7243fafb46` |
| Sample | [2021](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2021/fi-ege-2021.zip) | 18 | `60930606fc57d32796385795d49809eff98f8f034340d5db374eb7594c100cfd` |
| Sample | [2022](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2022/fi_11_2022.zip) | 21 | `7131c2b9185c018fe30459da8abf54fa613c47b247be583acc62e0e4ecf4f7d8` |
| Sample | [2023](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2023/fi_11_2023.zip) | 21 | `a5174740e49cb3626f371ed7b2addc0d078fe6630f98bf7133540f3329bce485` |
| Sample | [2024](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2024/fi_11_2024.zip) | 18 | `746903cadd391a52948aea59155f713c7677521ba22b52c369d2473fb0fc2057` |
| Sample | [2025](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2025/fi_11_2025.zip) | 20 | `ac9bcf8d54e2511e495ee33932acfecaf9bf9e04cdbe4c16e2258693838b31fc` |
| Sample | [2026](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2026/fi_11_2026.zip) | 21 | `e93318f05b38a664a09a7b154a24710930b833c7a18110f81470398f34fa716a` |
| Sample | [2027](https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2027/fi_11_2027.zip) | 21 | `34f98584c0f88f521884ecda2b2497de39a74968d6518c350db814e3edcda27a` |
| Open paper | [2022](https://doc.fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege/2022/Fiz_1_ege2022.zip) | 8 | `5d3f319cc3c5f8ab218e89da27250dcded7285db6c078cfaf303ec9878065448` |
| Open paper | [2023](https://doc.fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege/2023/Fiz_1_ege2023.zip) | 8 | `eca1b990cc8903556cd4d3c4e22a2ec69c4d4330ea5215021907567c73047fbc` |
| Open paper | [2024](https://doc.fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege/2024/Fiz_1_ege2024.zip) | 7 | `739987c3cc04de50a999a2aed08ebf3dfab19ff00a1bea6367e653f12c91bd9a` |
| Open paper | [2025](https://doc.fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege/2025/Fiz_1_ege2025.zip) | 8 | `1e7666aec930e6be2bd623f144c5c58a50cddf0f49298b8ae119e893e11ff20d` |
| Open paper | [2026](https://doc.fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege/2026/Fiz_1_ege2026.zip) | 7 | `f4a2f6f769fc230c8bbfa2766f0a800f571ec6e22d71fef7551137c9949d3a62` |
| Open paper | [2025, Braille](https://doc.fipi.ru/ege/otkrytyy-bank-zadaniy-ege/otkrytyye-varianty-kim-ege/2025/fiz_2025_braille.zip) | 6 | `99e0a25676b9b8c32a0568d6b3be0d2524b69d005a19c871fe87d936fc354116` |
| Mechanics navigator | [2023](https://doc.fipi.ru/navigator-podgotovki/navigator-ege/2023/fi-1-mehanika.pdf) | 10 | `26f1ba7890fde924603b6261d350461214eade1ffc75e0436cd0ddfa41763d94` |
| Mechanics navigator | [2024](https://doc.fipi.ru/navigator-podgotovki/navigator-ege/2024/fi-1-mehanika.pdf) | 9 | `83772eeeb2d1b4f16a71d1027ed3871e2b9d9f56610a2398b62a4c704b148b22` |
| Mechanics navigator | [2025](https://doc.fipi.ru/navigator-podgotovki/navigator-ege/2025/fi-1-mehanika.pdf) | 10 | `f86c60eaa0993c78eb30418d43a4df9d53749a40b9e4cd89c202063bd1b8876d` |
| Mechanics navigator | [2026](https://doc.fipi.ru/navigator-podgotovki/navigator-ege/2026/fi-1-mehanika.pdf) | 10 | `fd2eaee517a2e633d9a507c248c259858ea794e2ca25556f56828aa54e030378` |
| Teachers | [2019](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2019/fizika_2019.pdf) | 30 | `0aa183d94176373d3e3686bafc91388bf999ca7e89b0a51cd9e06c1cc807c161` |
| Teachers | [2020](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2020/Fizika_mr_2020.pdf) | 29 | `4953fa6b6fffe26812e84ca7fed6406a25a03e00ff80beae1abfcb606fbc0edc` |
| Teachers | [2021](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2021/fiz_mr_2021.pdf) | 34 | `123eb709016665daa79aacc59640ce1d2c1d4d65291cb68062bd43d0fc2d891f` |
| Teachers | [2022](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2022/fi_mr_2022.pdf) | 40 | `75ecd16486dfc45fe9bed88bb23898094d08d0d39c1356bc7fab7fc76c926534` |
| Teachers | [2023](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2023/fi_mr_2023.pdf) | 34 | `a4b674c3733b48f8bb84b49e15724764a83fa2869dc9e67958988f389a792c48` |
| Teachers | [2024](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2024/fi_mr_2024.pdf) | 35 | `9f134e995ac86af3a1d354188dfe1443053a23694c6ade927c84004f0e5d2c37` |
| Teachers | [2025](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2025/fi_mr_2025.pdf) | 37 | `6c3b119600288f1e35ba53f1ef8e2e6fd57a0d610cfb19ad737a71b460c852e3` |
| Teachers | [2026](https://doc.fipi.ru/ege/analiticheskie-i-metodicheskie-materialy/2026/fi_mr_2026.pdf) | 37 | `9ce0e2d6dbfcbc186e01cc85ec6273df952bc2bf69253d7a9a1582d014da438b` |
| Subject commissions | [2022](https://doc.fipi.ru/ege/dlya-predmetnyh-komissiy-subektov-rf/2022/fizika_mr_ege_2022.pdf) | 123 | `de5867707f3a1a0b238d1839a15e026a1049933df67fb839953c17fb2a6f7b31` |
| Subject commissions | [2023](https://doc.fipi.ru/ege/dlya-predmetnyh-komissiy-subektov-rf/2023/fizika_mr_ege_2023.pdf) | 135 | `937187b3ad3e82b8ec69d9ba09b130780f7618ef4153efeebe39ff899a866730` |
| Subject commissions | [2024](https://doc.fipi.ru/ege/dlya-predmetnyh-komissiy-subektov-rf/2024/fizika_mr_ege_2024.pdf) | 169 | `7920e1246eb169682c9261b32aa312200bf5cd33d5a728b0c3bada51c3996210` |
| Subject commissions | [2025](https://doc.fipi.ru/ege/dlya-predmetnyh-komissiy-subektov-rf/2025/fizika_mr_ege_2025.pdf) | 196 | `966ff5f20ca8cdc82806096385cd2f3d5f1f68ddd0ae70dea664be705b762562` |
| Subject commissions | [2026](https://doc.fipi.ru/ege/dlya-predmetnyh-komissiy-subektov-rf/2026/fizika_mr_ege_2026.pdf) | 208 | `c95f37a92615538a64b9a6354ed6952b9da0dc393e17ba0bb78d0c373019aabe` |

## Offline register check

Run this Python 3 block from the repository root to verify original fields, roles, categories and counts. Review match quality manually. The check also accepts the original role and relationship labels in older snapshots.

```python
from collections import Counter
from pathlib import Path
import json, re

folder = Path("docs/dynamics-26")
raw = Path("maps/26/data.js").read_text(encoding="utf-8")
data = json.loads(raw.split("=", 1)[1].strip().rstrip(";"))
tasks, nodes = data["tasks"], data["nodes"]
audit = json.loads((folder / "audit.json").read_text(encoding="utf-8"))
md = (folder / "register.md").read_text(encoding="utf-8")
ids = [a["id"] for a in audit]
assert len(ids) == len(set(ids)) == 119 and set(ids) == set(tasks)
assert re.findall(r"^### ID (\d+)$", md, re.M) == ids
cards = dict(zip(ids, re.split(r"^### ID \d+$", md, flags=re.M)[1:]))
pairs = [(i, n) for n in nodes for i in [n["id"]] + n["practice"]]
assert len(nodes) == 43 and len(pairs) == len(dict(pairs)) == 85
assert set(dict(pairs)) == {i for i, t in tasks.items() if t["cat"] != 3}
assert len(data["branches"]) == 8 and len(data["edges"]) == 59
assert sum(tasks[i]["cat"] != tasks[n["id"]]["cat"] for i, n in pairs) == 20
legacy_roles = {'main': 'основная', 'practice': 'практика', 'excluded': 'вне карты'}
for a in audit:
    i = a["id"]
    t, n = tasks[i], dict(pairs).get(i, {})
    assert (i, a["category"], a["section"], a["index"]) == (t["id"], t["cat"], t["sec"], t["n"])
    assert (a["node_id"], a["node"]) == (n.get("id"), n.get("title"))
    role = "excluded" if not n else "main" if i == n["id"] else "practice"
    assert a["role"] in (role, legacy_roles[role])
    assert a["condition_in_js"] == bool(t.get("text"))
    assert bool(a["local_pdf_page"]) == (not n or i == "25392")
    for key in ("url", "src", "labels", "found", "excluded", "foundExcl"):
        assert a["original"][key] == t.get(key)
    assert all(a[k] for k in ("evidence", "description", "differences", "remaining", "reason", "confidence", "match"))
    assert a["status"] in range(1, 8) and a["recommended_category"] in (1, 2, 3)
    card = cards[i]
    assert all(e["url"] in card for e in a["evidence"])
    if a["role"] == role:
        assert all(a[key] in card for key in ("description", "differences", "remaining"))
        assert all(e["title"] in card for e in a["evidence"])
assert Counter(a["category"] for a in audit) == {1: 32, 2: 53, 3: 34}
assert Counter(a["recommended_category"] for a in audit) == {1: 13, 2: 72, 3: 34}
assert sum(a["category"] != a["recommended_category"] for a in audit) == 21
legacy_relations = {
    "совпадение": "match",
    "числа": "numbers",
    "прототип": "prototype",
    "контроль": "control",
    "модель": "model",
    "рисунок": "figure",
    "неверная ссылка": "wrong link",
}


def relation(e):
    return legacy_relations.get(e["relation"], e["relation"])


assert Counter(relation(e) for a in audit for e in a["evidence"]) == {
    "match": 140, "prototype": 95, "numbers": 33, "model": 15,
    "control": 5, "figure": 1, "wrong link": 1,
}
exact = [(a["id"], e["url"]) for a in audit for e in a["evidence"]
         if e["official"] and relation(e) == "match"]
assert {i for i, url in exact} == {a["id"] for a in audit if a["status"] == 1}
assert (len(exact), len(set(exact)), len({url for i, url in exact})) == (35, 33, 27)
assert len({i for i, url in exact}) == 22
print("OK", len(ids), Counter(a["status"] for a in audit))
```
