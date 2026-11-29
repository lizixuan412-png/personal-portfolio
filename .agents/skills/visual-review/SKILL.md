---
name: visual-review
description: Use when reviewing this portfolio website's visual quality, content, responsive behavior, or interactions in a real browser, or when validating visual changes before acceptance.
---

# Visual Review

## Review roles

Assess the site from each relevant perspective and record concrete observations:

1. Senior UI/UX designer: hierarchy, typography, composition, accessibility, and responsive behavior.
2. National Innovation and Entrepreneurship Competition team lead: clarity of problem, solution, evidence, team role, and project credibility.
3. Corporate recruiter: role fit, contribution, skills evidence, scanability, and contact path.
4. Innovation and entrepreneurship mentor: user need, feasibility, validation, differentiation, and next steps.
5. Senior frontend engineer: broken states, responsive layout, interaction behavior, console errors, and implementation risks.
6. Strict reviewer: unsupported claims, missing evidence, dead links, inconsistencies, and unverified assertions.

Across roles, check whether the page communicates the positioning **Business × Engineering × AI** through evidence: a legible problem/value, the user's engineering contribution, and an accurate account of AI's role when applicable. Do not penalize projects that do not use AI, and flag visual language that implies capabilities the project does not have.

## Browser review workflow

1. Inspect project scripts and start the local development server using the repository's documented command. Record whether it started and the local URL.
2. Check Playwright/browser availability. If the server or browser cannot be used, record the blocker and mark browser-dependent checks unverified; do not infer visual quality from source code.
3. Use Playwright to open the actual local site and capture a full-page screenshot plus screenshots of important modules.
4. Inspect each key route at these viewport sizes: 1440 × 900, 1280 × 800, 768 × 1024, and 390 × 844.
5. Exercise navigation, theme switching, language switching, project detail pages, and résumé download. Verify destinations and resulting behavior, not only that controls are visible.
6. Check browser console errors and observe text clipping, overflow, image cropping, focus/keyboard behavior, and unusable controls.
7. Review findings through the six roles above. Produce a prioritized issue list with route, viewport, observed evidence, and expected behavior.
8. Fix confirmed issues using the smallest change that preserves approved design and behavior. Do not change approved visual direction without user confirmation.
9. Reopen affected routes and repeat relevant interactions and viewports. Capture and inspect updated screenshots; close an issue only after its fix is observed.
10. Report verified passes, failures, and unverified items separately. Never claim a check passed unless it was actually performed.

## Acceptance

- Actual browser screenshots were viewed for full pages and key modules, including all four specified viewport sizes for relevant routes.
- Navigation, theme, language, project detail, résumé download, and console behavior were exercised or explicitly marked unverified with the reason.
- Review findings contain evidence and role-specific reasoning rather than generic scores.
- Fixed issues were retested in the browser.
- Final report distinguishes verified, failed, and unverified results; source inspection alone is not visual verification.
