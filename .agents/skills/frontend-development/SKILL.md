---
name: frontend-development
description: Use when implementing, extending, or maintaining this personal portfolio website's frontend, components, interactions, responsive layouts, localization, themes, or project detail pages.
---

# Frontend Development

## Target stack

Preferred stack: React, TypeScript, Vite, Tailwind CSS, Motion, and Lucide Icons. First inspect the existing repository and confirmed design. Treat this as the target for a new implementation or an agreed migration; do not introduce the stack or rewrite working code solely to match this list. Add dependencies only when a concrete need justifies them.

## Development standards

- Keep personal profile and project content in data modules, separate from reusable UI components.
- Model project data so business/user problem and value, engineering approach and personal contribution, AI role (when applicable), and evidence/status can be represented distinctly. Do not require every project to claim AI use; distinguish an implemented AI feature from AI-assisted work or a future idea.
- Build reusable components where they reduce duplication without obscuring simple page structure.
- Support complete Chinese and English content, with a clear, accessible language switch.
- Support light and dark themes with readable contrast and a clear, accessible theme control.
- Support desktop, tablet, and mobile layouts, including independent project detail pages.
- Give every interactive control a defined, working outcome. Use links for navigation and buttons for actions; do not render inert controls or invent unrelated behavior to make a control seem functional.
- Preserve confirmed page designs and existing behavior. Before modifying code, inspect relevant components, styles, routes, and data; make the smallest change that meets the request.
- Do not claim tests, results, or personal content that have not been verified or provided.

## Implementation workflow

1. Inspect the current implementation, package scripts, routes, and confirmed design; identify the smallest safe change.
2. Confirm the requested behavior and relevant content, especially link destinations, localization, theme behavior, and project detail data.
3. Implement with the existing architecture where practical; keep data and presentation separate and avoid unnecessary dependencies.
4. Run the available TypeScript check and production build. Open the changed pages in a browser and check the console, working controls, links, and desktop/tablet/mobile layouts.
5. Fix observed failures, repeat the relevant checks, and report exactly which commands and browser checks ran. Mark anything not run as unverified.

## Acceptance

- TypeScript type check passes.
- Production build passes.
- No material browser console errors on reviewed routes.
- No invalid or placeholder links; every interactive control has a working behavior.
- No horizontal overflow on mobile; tablet and desktop layouts remain usable.
- Language and theme controls work consistently across routes and states.
- Each project detail page opens and presents its own verified content.

If the repository has no implementation yet, report that application checks cannot run until an implementation exists; never claim them as passing.
