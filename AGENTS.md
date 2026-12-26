# Physics EGE problem maps agent instructions

<!-- Shared block. Keep identical across repositories. Change everywhere together. -->
## Scope

Apply these rules to repository file work. For conversation or advice, answer the question. A request for an explanation does not authorize edits.

## Start

1. Read `STATE.md` and “This project”.
2. Read the relevant plan in `docs/` if available.
3. Preserve others' unfinished changes. Consult `docs/archive/` and extensive history only for specific questions.

## Project status (STATE.md)

Always keep a short `STATE.md` at the root, even when idle.

**At the start**, compare the “Current as of” commit with recent `main` history. Reconcile later changes before relying on the summary. Tell the user if it conflicts with files, branches or PRs.

**At session end**, if anything changed, update `STATE.md` in the same PR. Refresh “Current as of”. Edit only your workstream's lines to avoid conflicts with parallel PRs.

- Aim for at most 40 lines. Keep details in the plan. Give only status, next step and a link for each workstream.
- Use only `in progress`, `awaiting decision`, `awaiting external input` (server, data, access) or `deferred`. Remove completed items. Git and plans retain history.
- Under “Open Git work”, list open PRs and branches with unmerged work. Omit merged branches.

## Preferences and constraints

Save permanent rules only on explicit user instruction. Keep one-off requests within scope. For temporary constraints, name the scope and review trigger. If an old rule materially limits a current choice, show it to the user at decision time and name the excluded option. Record standing owner decisions under “This project” in “Agreements”.

## Prevent repeat mistakes

Check the goal early. A correct explanation may skip a step students need to solve similar problems. Catch that on the first example.

For repeatable mistakes, find and change the cause, whether method, sequence, wording, diagram or code. Record the lesson where it will help next time. Refine ineffective rules. One-off fixes need no new rule.

## Git, checks and merges

- Branch from current `main`, commit and open a PR into `main`. Never push directly to `main`.
- Always open the PR yourself without waiting for a separate request. The owner has authorized this.
- For code or data, run the checks in “This project”. For docs only, check changed links and run `git diff --check`.
- Merge your own PR once checks pass, including CI where available. This includes AI instructions (`AGENTS.md`, `CLAUDE.md`, `docs/prompts/`).
- Only the owner may merge changes to owner decisions in “Agreements” unless the owner specifically commissioned the change. Otherwise leave the PR open and report it. Follow project-specific merge limits below.
- Report if merging publishes the site.
- Distinguish saved files, commits and GitHub changes (branch or `main`). If you cannot write files, provide text for manual transfer.

## Personal data

Never put student names, answers, photos or secrets in files, commits or PRs.

## Files

Git history is permanent.

- Store material as Markdown and diagrams and graphs as SVG or code.
- Compress photos to at most 300 KB before adding them.
- Keep PDFs, scans, videos and other large files on the owner's Google Drive. Commit links only.
- Build outputs such as PDFs from source. Commit generated pages only when “This project” identifies them as published directly from the repository.
- Never move existing large files or purge them from history without an owner decision.

## Commands

These commands work with any AI assistant. If it does not read instructions automatically, ask it to open `AGENTS.md` on GitHub. Original command aliases remain valid.

- **Project review** (`Ревизия проекта`) — run a [project review](docs/prompts/project-review.md).
- **Send context** (`Передача контекста`) — use “Send context” in the [handoff guide](docs/prompts/handoff.md).
- **Accept context** (`Принять контекст`) — use “Accept context” in the [same guide](docs/prompts/handoff.md).
<!-- End shared block -->

## This project

The [map catalog](https://ddphys-roadmap.beautifulflair1.chatgpt.site) supports lesson planning. Maps are standalone HTML, CSS and JavaScript pages.

Run `python -m http.server 8000` from the root. For code or data changes, open the catalog and affected pages via the [README links](README.md), test navigation in a browser and run the checks in the relevant map plan.

### Agreements

| Rule | Scope | Review trigger |
| --- | --- | --- |
| Obtain the teacher’s agreement before changing selection, branch contents or learning materials. | Maps, problem statements, sources and classification. | When the teacher agrees. |

Map plans cover [Statics 22](docs/statics-22.md), [Dynamics 26](docs/dynamics-26.md) and [Statics 26](docs/statics-26.md).
