# Progress

What's built and what's next. **Update this file whenever something is built, fixed or deployed**: tick the step, change the
table when a stage's status moves, add a dated log entry, newest first. Then run `npm run progress`, which builds
[progress.html](progress.html) and stops if the table and the steps disagree. Never edit the HTML.

**Now:** The professional site (five pages plus one per project, with architecture diagrams) is live at https://christos.kondarras.link and on GitHub.
Open: the degree and certificates need confirming, and the link to KaraChat's public repo waits for that repo.

## When the user says "continue"

1. Read **Now** and **Waiting for the user**.
2. Do the next open step that isn't marked (you).
3. Update this file, then run `npm run progress`.

Always ask before committing, pushing or deploying.

## Steps

| Stage | Builds | Status |
|---|---|---|
| 1 | **Redesign**: New look, rolling die, projects, guides | ✅ Done |
| 2 | **Go live**: Approval, old design system, deploy | ✅ Done |
| 3 | **Second version**: New colours, photo, guides from the projects | ✅ Done |
| 4 | **Freedive version**: One page from GitHub, with the six projects | ✅ Done |
| 5 | **Professional site**: Several pages, transitions, architecture diagrams | 🟡 Live, two open details |

## Waiting for the user

| What | Blocks | Where |
|---|---|---|
| Delete the old design system page on claude.ai, if you no longer want it | nothing | YOUR-STEPS.md 1 |
| Confirm the degree and certificates to show | 5.5 | YOUR-STEPS.md 3 |
| Publish the clean public copy of KaraChat | 5.6 | YOUR-STEPS.md 2 |

## Stage 1, Redesign

- [x] 1.1 New colours, font and shape; the name that folds into the logo; the page that darkens on the way down
- [x] 1.2 The 12-sided die, rolled by scrolling on Projects and by a button on the home page
- [x] 1.3 Six projects, the client ones anonymous
- [x] 1.4 Guides as a pile of sheets, and the new page transition
- [x] 1.5 Checks: computer, phone, phone on its side, less motion

## Stage 2, Go live

- [x] 2.1 (you) Approve the site
- [x] 2.2 (you) Decide about the old design system: removed
- [x] 2.3 Commit and deploy

## Stage 3, Second version

- [x] 3.1 New colours: dusk blue and apricot
- [x] 3.2 The photo as a plain portrait, no pentagon
- [x] 3.3 Six guides, one lesson from each project, each linking to it
- [x] 3.4 Commit and deploy

## Stage 4, Freedive version

- [x] 4.1 Pull the freedive redesign from GitHub
- [x] 4.2 Add the six projects; old project links lead to them
- [x] 4.3 Check in the browser and deploy

## Stage 5, Professional site

- [x] 5.1 Design approved: recruiters first, several pages, diagrams
- [x] 5.2 Home and one project page, approved by the user
- [x] 5.3 Experience, Projects, Guides, About and all six project pages
- [x] 5.4 Browser checks, commit, push and deploy
- [ ] 5.5 Confirm the degree and certificates
- [ ] 5.6 KaraChat links to its public GitHub repo: replace `note` with `link` in `src/data.js`

## Log

- 2026-12-31: **The professional site is live**
  The user found the freedive not professional enough and didn't want a single page. The new site is for recruiters: facts first, Download CV on
  every page, an architecture diagram for each project. All earlier content is kept; where versions disagreed, the CV won.
- 2026-12-31: **The freedive version is live**
  It came from GitHub and replaces the dusk blue version. Added the six projects, and kept the phone menu on one row by hiding "Now" there.
  Checked in the browser at computer, tablet and phone sizes before the deploy; the live files match the build.
- 2026-12-29: **Second version is live**
  Committed and deployed, then checked on the live site at computer and phone size.
- 2026-12-29: **New colours, photo and guides**
  The user didn't like the beet colours or the pentagon around the photo. The guides are now lessons from the six projects. KaraChat's repo
  is still private, so the site says the code is going public, without a link.
- 2026-12-29: **New design is live**
  Approved, committed and deployed. The old design system folder is gone from the repo.
- 2026-12-29: **New design and six projects**
  Replaced the green "Schematic" look and its terminals with beet and sprout, a rolling die and a new structure for every page. Added the
  projects. The projects made for clients carry no names, places or links, because this repo is public too.
