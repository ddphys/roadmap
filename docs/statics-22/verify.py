"""Check the Statics 22 snapshot with python3 docs/statics-22/verify.py."""
import csv
import json
import math
import re
from collections import Counter
from hashlib import sha256
from pathlib import Path

HERE = Path(__file__).resolve().parent
MAP = HERE.parents[1] / "maps/22"


def check(ok, reason):
    if not ok:
        raise ValueError(reason)


def rows(filename):
    for line in (HERE / filename).read_text(encoding="utf-8").splitlines():
        if line.startswith("| "):
            yield [x.strip() for x in line.strip("|").split("|")]


def indexed(filename):
    table = {}
    for row in rows(filename):
        if re.fullmatch("r?[0-9]+", row[0]):
            check(row[0] not in table and all(row), (filename, row))
            table[row[0]] = row
    return table


def close(a, b):
    check(math.isclose(float(a), b, rel_tol=1e-8, abs_tol=1e-9), (a, b))


def calculations():
    # Independent SI calculations without reading CSV answers.
    ans = {}

    def record(key, value, unit):
        check(key not in ans and value > 0, key)
        ans[key] = (value, unit)

    record("14420", 1 / (1 + 3), "m")
    record("14421", 3 * .25 / .75, "kg")
    record("14423", (1 * .5 + 2) / (7 + 1 + 2), "m")
    record("14422", (7 * .25 - 1 * .25) / .75, "kg")
    record("14419", math.sqrt(40 * 10), "N")
    record("150010", (2 * .5 + .5 * .36 + .5) / (2 + 7.5 + .5 + .5), "m")

    # Check direct and inverse problems about the opposite end.
    g = 10
    for key, load, rod, length, arm, force in [
        ("34599", 75, 10, 4, 1.6, None), ("93792", 80, 20, 4, 1, None),
        ("14417", None, 20, 4, 1, 400), ("94030", 75, 20, None, 1, 350),
        ("169712", 75, 10, 4, None, 350), ("64973", 120, 30, None, 1, 300)
    ]:
        half = rod * g / 2
        if force is None:
            force = load * g * arm / length + half
            record(key, force, "N")
        elif load is None:
            load = (force - half) * length / (arm * g)
            record(key, load, "kg")
        elif length is None:
            length = load * g * arm / (force - half)
            record(key, length, "m")
        else:
            arm = (force - half) * length / (load * g)
            record(key, arm, "m")
        reaction = (load + rod) * g - force
        check(0 < arm < length and reaction > 0, key)
        close(reaction * length, load * g * (length - arm) + half * length)
    other_length = (1200 + 300 + 300) * 1 / (300 + 300 / 2)
    close(1200 * 1, 300 * (other_length - 1) + 300 * (other_length / 2 - 1))
    record("86311", 30 * g * .15 / 75, "m")
    record("r3306", 15 * g * .5 / 1, "N")
    record("r3418", 2 * 400 / g, "kg")

    # Derive overhang from combined center of mass and check moments at the edge.
    def fraction(mass, payload):
        x = 1 - (mass / 2 + payload) / (mass + payload)
        close(mass * (.5 - x), payload * x)
        return x

    x = fraction(.250, .125)
    record("102953", .6 * x, "m")
    record("27741", .9 * (x - .25), "m")
    record("r51041", x, "1")
    for key, limit in (("64701", .1), ("r37904", .25)):
        payload = limit * (.5 - 1/3) / (1/3)
        close(fraction(limit, limit), .25)
        close(fraction(limit, payload), 1/3)
        record(key, payload, "kg")

    for key, length, mass, deg, normal, bottom in [
        ("81710", 3, 5, 60, None, 2), ("171251", 2, 5, 30, 15, None),
        ("189673", 4, 2, 30, 7.5, None)
    ]:
        a = math.radians(deg)
        if normal is None:
            normal = mass * g * bottom * math.tan(a) / length
            record(key, normal, "N")
        else:
            bottom = normal * length / (mass * g * math.tan(a))
            record(key, length - bottom, "m")
        check(0 < bottom < length, key)
        close(normal * length * math.cos(a) + mass*g*(length-bottom)*math.sin(a),
              mass*g*length*math.sin(a))
    record("97075", .6 + math.sqrt(.5**2 - .3**2), "N")
    record("20560", math.sqrt(.5**2 - (.1*g - .6)**2), "N")
    a = math.pi / 4
    ab = 1.75 / math.cos(a)
    check(ab < 2.5, "Beam too short")
    normal = 700 * 1.25 * math.sin(a) / ab
    tension, floor = normal * math.cos(a), 700 - normal * math.sin(a)
    close(floor * 1.75, tension * 1.75 + 700 * (1.75 - 1.25 / math.sqrt(2)))
    for key, value in [("14416", normal), ("14414", tension), ("14415", floor)]:
        record(key, value, "N")
    record("r9099", 20*g/2 * math.tan(math.radians(60)), "N")
    record("r9130", round(20*g/2 * math.tan(math.radians(30))), "N")
    return ans, {"64973": other_length, "r51041": fraction(.5, .125)}


def main():
    raw = (MAP / "data.js").read_bytes()
    data = json.loads(raw.decode().split("=", 1)[1].strip(" ;\r\n"))
    tasks, nodes = data["tasks"], data["nodes"]
    active = {i for i, t in tasks.items() if not t.get("excluded")}
    owners = {}
    for n in nodes:
        for i in [n["id"], *n["practice"]]:
            check(i not in owners, ("Duplicate assignment", i))
            owners[i] = n["id"]
    check(set(owners) == active, "Problem assignments")
    category = Counter(tasks[i]["cat"] for i in active)
    bank = Counter(t["bank"] for t in tasks.values())
    edges = {(e["source"], e["target"]): e["type"] for e in data["edges"]}
    check(len(edges) == len(data["edges"]), "Duplicate edge")
    stats = dict(total=len(tasks), included=len(active), excluded=len(tasks)-len(active),
                 totalSk=bank["sk"], totalRe=bank["re"], nodes=len(nodes),
                 practice=len(owners)-len(nodes), cat1=category[1], cat2=category[2],
                 cat3=category[3], noSrc=sum(not tasks[i]["labels"] for i in active),
                 edgesReq=list(edges.values()).count("req"), edgesUse=list(edges.values()).count("use"))
    stats.update(Counter(n["route"] for n in nodes))
    for k, v in stats.items():
        check(v == data["meta"]["stats"][k], (k, v))
    print(stats)
    with (HERE / "audit.csv").open(encoding="utf-8", newline="") as f:
        registry = list(csv.DictReader(f))
    check(len(registry) == len(tasks) == 33 and {r["id"] for r in registry} == set(tasks), "CSV")
    sources = indexed("SOURCES.md")
    figures = indexed("FIGURES.md")
    physics = indexed("PHYSICS.md")
    check(set(tasks) == set(sources), "Sources")
    check(active == set(figures) == set(physics), "Physics and figures")
    method = list(rows("METHODOLOGY.md"))
    # Older audit snapshots used the original map language for edge types and ratings.
    confidence = {'В': 'H', 'С': 'M'}
    grades = {'К': 'C', 'М': 'M', 'Р': 'R', 'О': 'O'}
    edge_types = {"required": "req", "useful": "use", "нужно": "req", "полезно": "use"}
    check([(r[0], r[1], edge_types[r[2]]) for r in method if r[2] in edge_types] ==
          [(a, b, kind) for (a, b), kind in edges.items()],
          "Edges and order")
    for n in nodes:
        check(any(r[:2] == [n["id"], ", ".join(n["practice"]) or "—"] for r in method), n["id"])
    answers, alternatives = calculations()
    check(set(answers) == active and len(active) == 30, "Calculations")
    for r in registry:
        i = r["id"]
        t = tasks[i]
        check(None not in r and (t["id"], t["code"], t["bank"]) == (i, r["code"], r["bank"]), i)
        check(str(t["cat"]) == r["cat_now"] and r["model"] and r["evidence"], i)
        priority, rating = sources[i][3].split()
        rating = confidence.get(rating, rating)
        check(rating == confidence.get(r["confidence"], r["confidence"]), i)
        check(sources[i][1:3] == [r["source_status"].replace("+", ","),
              r["cat_now"] + "→" + r["cat_proposed"]] and priority == r["source_priority"], i)
        if i not in active:
            check(r["role"] == "excluded" and any(row[0] == i for row in method), i)
            continue
        check(owners[i] == r["node"] and r["role"] == ("main" if i == owners[i] else "practice"), i)
        check(t["fig"] == "fig/" + r["figure"] and (MAP / t["fig"]).is_file(), i)
        grade = figures[i][2].split()[0]
        check(t["fig"] in figures[i][1] and
              grades.get(grade, grade) == grades.get(r["figure_grade"], r["figure_grade"]), i)
        value, unit = answers[i]
        check(r["unit"] == unit and bool(r["alternative_si"]) == (i in alternatives), i)
        close(r["answer_si"], value)
        if i in alternatives:
            close(r["alternative_si"], alternatives[i])
    files = list((MAP / "fig").glob("*.svg"))
    check({f.name for f in files} == {r["figure"] for r in registry if r["figure"]}, "SVG inventory")
    check(len(files) == 19 and len({sha256(f.read_bytes()).digest() for f in files}) == 18, "SVG")
    check(sha256(raw).hexdigest() == "6fc9170b5268a8bb590889d14f392045f19ffd52bf5c97cb09785068a902a602",
          "data.js changed since the audit. Repeat the subject review.")
    print("Checked 33 IDs, 30 calculations, 2 alternatives, 19 SVGs, 13 nodes and 12 edges.")
    print("Proposed categories", Counter(r["cat_proposed"] for r in registry))
    print("Included problem statuses", Counter(s for r in registry if r["id"] in active
                                        for s in r["source_status"].split("+")))


if __name__ == "__main__":
    main()
