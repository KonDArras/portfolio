# Professional multi-page portfolio: design

Status: approved by Christos on 2026-12-31, and built. Lines marked *(call)* are Claude's choices, not his.

## Intent

Promote Christos as a cloud engineer. The reader is mostly a recruiter, who should **download the CV and get in touch**.
A hiring manager who reads on should find real architecture.

## Goals

- Within a few seconds, Home shows the role, the current jobs, AWS and Terraform, the certificates, and Download CV.
- Several pages, with smooth transitions between them.
- An architecture diagram for each of the six projects.
- Everything the earlier versions had is still on the site (see Content).

## Not wanted

- A theme or game that gets more attention than the work: no die, diver, terminal or typing effects.
- A single long page.
- Claims the CV doesn't support. Anything that identifies the three clients; this repo is public.

## Approaches

- **A. Clear profile**: light, strong type, facts first. Quickest to scan. **Chosen by Christos, with B's diagrams.**
- B. Architecture first: most memorable, but the experience and CV get less attention.
- C. Console style: technical at a glance, but common, and harder for non-technical recruiters.

## Pages

Every page has a top bar with the name, Experience, Projects, Guides, About and a **Download CV** button. Every page ends with the
same contact band: email, LinkedIn, Download CV.

| Page | Holds |
|---|---|
| Home | Name, role, one-sentence summary, photo, Download CV and Contact me. Then: current jobs, certificates, skills in four groups, selected projects, a short career summary |
| Experience | All five jobs in full with company links, the earlier work from 2017 to 2020, skills with levels, education, certificates, what he is studying for, and the release walkthrough |
| Projects | Six projects, each with its kind, stack and a small version of its diagram |
| One page per project | What it is, the diagram, the decisions behind it, the stack, a link or the privacy note, its guide, next project |
| Guides | All ten: six from the projects, four on Terraform state, pipelines, serverless and SIEM |
| About *(call)* | Photo, a short introduction, all hobbies with their icons and lines, languages from the CV, contact |

## Content: everything kept

- Projects 6, guides 10, jobs 5 plus earlier work, all skills from every version with their levels, education, certificates.
- Hobbies: hiking, triathlon, D&D, beer making, freediving, homesteading (and the tree hugging).
- The release walkthrough, including the rollback, becomes a plain pipeline drawing without the diving words *(call)*.
- The old terminal demo is not brought back: the pipeline drawing shows the same thing with real content *(call)*.
- Where versions disagree, the CV wins *(call)*.

## Diagrams

- Drawn as SVG in the page, from data, in one shared style. Six to ten boxes each, with the main path highlighted.
- Facts come only from each project's own infrastructure code and docs. Client diagrams name AWS services and general roles only.
- Each has a written description for screen readers, and stays readable on a phone by stacking vertically.
- The woodworking and D&D sites are simple (S3 and CloudFront). Their diagrams stay simple.

## Look *(call, using colours and a font he already approved)*

- Near-white background, dark ink text, dusk blue as the one main colour, apricot only for the main button. Archivo.
- The photo stays a plain portrait with rounded corners.

## Transitions

- Between pages: the old page fades as the new one slides in slightly, about 300 ms. The top bar stays still.
- Opening a project: its title and diagram move from the list into place on the new page.
- On a project page, the diagram draws its main path once.
- People who ask for less motion get plain page changes. A browser without support also gets plain page changes.

## How it's built *(call)*

- Still Vite, with React only at build time. Each page is a real HTML file (`experience.html`, `project-karachat.html`), so each has its own
  title, description and shareable link, and needs no change to the hosting.
- Transitions use the browser's own View Transitions between pages. No animation library and no framework sent to visitors.
- Old links (`#/projects`, `#/projects/<id>`, `#/guides`, and the freedive sections) lead to the new pages.

## Order of work

1. Home and one project page, working, with the transition between them. **Christos sees these before the rest is built.**
2. The other pages and diagrams.
3. Checks: phone, tablet and computer, keyboard, less motion, old links, no client details.
4. His approval, then deploy. The freedive version stays live until then.
