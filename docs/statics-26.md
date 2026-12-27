# Prompt for a Physics EGE Statics 26 map

Prepare a statics map for the teacher using the dynamics map as a model. Show the bank inventory and propose branches first. Resolve disputed problems and agree on branch contents before building. Keep replies short and emoji rare.

## 1. Inputs

Use these files in the roadmap project and `sources/`.

1. Study the [working dynamics map](../maps/26/dynamics.html), including the branch overview, full map, statement and figure cards, explained dependencies, routes, search, legend, register and first-visit hint. Data is in `window.MAP_DATA`.
2. Check [README.md](../README.md) for teacher decisions, selection rules and current status.
3. Use the [PDF of previously excluded problems](../sources/excluded-original.pdf) as a dynamics reference. Check the HTML for each problem’s current status.
4. The teacher will provide a separate Statics 26 bank PDF. Use its statements, source lines, figures and annotation links for the inventory.

## 2. Scope

Use the same model-based branches, problem nodes, dependencies, routes and sources. Cover only statics, including equilibrium, moments of forces, supports, hinges, ladders, levers, centers of mass, tipping and sliding. Exclude dynamics and conservation laws. List any off-topic PDF problems and ask me about them.

Statics likely depends on dynamics skills such as resolving forces, limiting static friction, strings and pulleys, and normal reactions. Mark each such prerequisite on the card as an input from dynamics and name the dynamics node. Do not draw lines between maps.

## 3. Procedure

### Step 1. Inventory

Extract every problem’s ID, subtopic number, statement, source line, original link and figures. Use the `#ID` and `Сообщить` (“Report”) markers in the PDF to match figures to IDs. Summarize the count, sources, subtopics, duplicates and off-topic problems.

### Step 2. Apply my selection rules

- Automatically exclude problems whose source line names an olympiad (Phystech, All-Russian, Kurchatov, Rosatom, Lomonosov or similar) or university entrance exam (MIPT, MSU additional entrance test).
- Then search EGE sites for every unsourced or olympiad problem. A problem can appear in both. Report which sources you verified.
- If an olympiad problem’s setup appears in FIPI material, show me and ask before deciding.
- On every Reshu EGE page, check the type. Д29 or another old designation means an obsolete prototype. `Тип 26` (Type 26) uses current numbering. Record any exam date and session listed.
- Check the FIPI open bank, sample papers and post-exam recommendations. If a document is unavailable, identify the PDF the teacher must supply.

### Step 3. Assign my three source categories

1. **FIPI and exam authors.** Reliable core material from real exams with year and session, sample papers, EGKR assessments and Demidova collections.
2. **Archival or uncertain.** Archived Reshu EGE problems (including Д29), practice papers and bank problems with no identified source. The setup is plausible.
3. **Olympiad or entrance exam only.** No match on EGE sites. Keep IDs and exclusion reasons in the third list.

A real exam label requires both year and paper. A search hit alone does not qualify. Assign category 1 only from the original PDF or FIPI documents. Never promote web finds automatically. Mark classifications provisional pending FIPI checks.

Produce three separate Markdown lists and one HTML map with two modes. “Confirmed” shows category 1. “Include uncertain” adds category 2. Check every problem’s own category, including practice variants. The reference only dims nodes by their main problem’s category. Keep category 3 off the map.

### Step 4. Design the map

- Propose branches from actual problems. Possibilities include force equilibrium, moments and levers, hinged or suspended rods, a ladder against a wall with friction, tipping versus sliding, composite centers of mass, and pulleys and tackle in equilibrium. Agree on branches with me before building.
- Each node teaches one key model or technique through a main problem and practice variants. Include title, branch, route (core, extended or deferrable), core order, difficulty from 1 to 5 with rationale, model, technique, purpose, prerequisites, new idea, added difficulty and reason for route placement.
- Explain each required (`req`) or useful (`use`) edge. Within-branch links are fine. Link branches only when needed. Avoid clutter.
- Order the core route so required prerequisites always come first.
- Omit solutions, answers and student progress. For now, disregard justification of why laws apply.

### Step 5. Check the data before building

Use the reference schema (`window.MAP_DATA` with `meta`, `branches`, `nodes`, `edges`, `tasks`). Give problems and nodes a `cat` of 1, 2 or 3.

- IDs are unique. Every included problem belongs to exactly one node.
- No node uses an excluded or category 3 problem.
- All edge endpoints exist. Required edges form no cycles.
- Core order has no gaps. All required prerequisites of core nodes are earlier core nodes.
- Every edge has an explanation.
- Text contains no em dashes.
- Every included problem has a statement and original link.

### Step 6. Match the reference design

- Copy statements verbatim from the PDF. Show the figure, source label and “Open original” link alongside.
- Never mention Shkolkovo in maps or text except in the original link. Convert its branded green shades to blue in figures and quantize the palette.
- Give each branch an SVG illustration using page color tokens. Style branch headings consistently in the branch color. Include a figure thumbnail on each problem card.
- Use a polished minimal design with light and dark themes. Avoid a cheap prototype look and generic AI clutter.
- Support smooth zoom and pan by wheel, drag and pinch. Prevent text selection during drags and card openings on clicks immediately after dragging.
- Embed all libraries, including any graph layout library such as dagre, in the file for offline use.

### Step 7. Test and deliver

Use Playwright to check for script errors and test the category switch, routes, search, cards and mobile widths. Visually inspect screenshots of key views for overlap and clipping.

Deliver one standalone HTML map, three category lists and an updated README with section status and open questions. Report unconfirmed items and what you need from me separately.

## Next steps

Get the Statics 26 bank PDF, take inventory and agree on branch contents with the teacher.
