# Physics EGE problem maps

[Open the site](https://ddphys-roadmap.beautifulflair1.chatgpt.site) · [Local catalog](index.html)

Use these interactive maps to plan lessons for Russia’s Unified State Exam (EGE). Download the whole repository and open `index.html` in a browser. To serve it locally, run `python -m http.server 8000` from the repository root and visit `http://localhost:8000`.

| Map | Included | Excluded but listed in the register |
| --- | --- | --- |
| [22 · Statics](maps/22/statics.html) | 30 problems in 13 nodes | 3 |
| [26 · Dynamics](maps/26/dynamics.html) | 85 problems in 43 nodes | 34 |

Use the “All maps” link in either map’s header to return to the catalog.

## Repository guide

- `index.html` and `assets/catalog.css` define the menu.
- `maps/22/data.js` holds the statics problems, nodes and edges. Of the 30 problems, 11 use figures from project files and 19 use diagrams drawn from the statements. See `maps/22/fig/`. Source categories are provisional.
- `maps/26/` contains the dynamics page, data and interface code. See [selection and expansion notes](docs/dynamics-26.md).
- [Statics 26](docs/statics-26.md) is planned. We still need the problem set.
